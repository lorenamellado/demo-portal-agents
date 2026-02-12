import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "./LoginForm";
import { useAuth } from "@/hooks/useAuth";

// Mock useAuth as required by AGENTS.md
jest.mock("@/hooks/useAuth");

const mockLogin = jest.fn();

describe("LoginForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useAuth as jest.Mock).mockReturnValue({
      login: mockLogin,
      isLoading: false,
      error: null,
    });
  });

  it("renderiza los campos de email y password", () => {
    render(<LoginForm />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /entrar/i })).toBeInTheDocument();
  });

  it("muestra error si el email es requerido", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    // Don't type anything in email
    await user.type(screen.getByLabelText(/contraseña/i), "password123");
    await user.click(screen.getByRole("button", { name: /entrar/i }));

    expect(
      await screen.findByText(/el email es requerido/i),
    ).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("muestra error si el password tiene menos de 8 caracteres", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), "test@example.com");
    await user.type(screen.getByLabelText(/contraseña/i), "short");
    await user.click(screen.getByRole("button", { name: /entrar/i }));

    const error = await screen.findByText(
      /la contraseña debe tener al menos 8 caracteres/i,
    );
    expect(error).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("llama a login con las credenciales correctas", async () => {
    const user = userEvent.setup();
    mockLogin.mockResolvedValueOnce(undefined);
    const mockOnSuccess = jest.fn();
    render(<LoginForm onSuccess={mockOnSuccess} />);

    await user.type(screen.getByLabelText(/email/i), "test@example.com");
    await user.type(screen.getByLabelText(/contraseña/i), "password123");
    await user.click(screen.getByRole("button", { name: /entrar/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });
    });

    await waitFor(() => {
      expect(mockOnSuccess).toHaveBeenCalled();
    });
  });

  it("deshabilita el botón mientras se procesa el login", () => {
    (useAuth as jest.Mock).mockReturnValue({
      login: mockLogin,
      isLoading: true,
      error: null,
    });

    render(<LoginForm />);
    const submitButton = screen.getByRole("button", { name: /entrar/i });
    expect(submitButton).toBeDisabled();
    expect(
      screen.getByRole("status", { name: /cargando/i }),
    ).toBeInTheDocument();
  });

  it("muestra el error de la API si el login falla", () => {
    const apiErrorMessage = "Credenciales inválidas";
    (useAuth as jest.Mock).mockReturnValue({
      login: mockLogin,
      isLoading: false,
      error: apiErrorMessage,
    });

    render(<LoginForm />);
    expect(screen.getByText(apiErrorMessage)).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(apiErrorMessage);
  });
});
