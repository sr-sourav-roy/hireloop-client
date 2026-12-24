"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Alert,
  Button,
  Card,
  FieldError,
  Form,
  InputGroup,
  Label,
  Spinner,
  TextField,
} from "@heroui/react";
import { Description, Radio, RadioGroup } from "@heroui/react";
import { Envelope, Eye, EyeSlash, Lock, Person } from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";

export default function AuthForm({ initialMode = "signup" }) {
  const router = useRouter();
  const [mode, setMode] = useState(initialMode);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [role, setRole] = useState("seeker");

  const isSignUp = mode === "signup";

  function switchMode() {
    setMode(isSignUp ? "signin" : "signup");
    setIsVisible(false);
    setErrorMessage("");
    setSuccessMessage("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    const email = String(values.get("email")).trim();
    const password = String(values.get("password"));

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const { error } = isSignUp
        ? await authClient.signUp.email({
            name: String(values.get("name")).trim(),
            email,
            role,
            password,
          })
        : await authClient.signIn.email({ email, password });

      if (error) {
        setErrorMessage(
          error.message || "Something went wrong. Please try again.",
        );
        return;
      }

      setSuccessMessage(
        isSignUp ? "Account created successfully." : "Signed in successfully.",
      );

      // wait 1 second so the user can read the message, then go home
      await new Promise((resolve) => setTimeout(resolve, 1000));
      router.push("/");
      router.refresh();
    } catch {
      setErrorMessage("Network error. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md p-6">
        <Card.Header>
          <Card.Title className="text-2xl font-bold">
            {isSignUp ? "Create account" : "Sign in"}
          </Card.Title>
          <Card.Description>
            {isSignUp ? "Enter your details to sign up." : "Welcome back."}
          </Card.Description>
        </Card.Header>

        <Card.Content className="mt-4 flex flex-col gap-4">
          {errorMessage && (
            <Alert status="danger">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Description>{errorMessage}</Alert.Description>
              </Alert.Content>
            </Alert>
          )}

          {successMessage && (
            <Alert status="success">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Description>{successMessage}</Alert.Description>
              </Alert.Content>
            </Alert>
          )}

          {/* key={mode} clears the fields when you switch */}
          <Form
            key={mode}
            className="flex flex-col gap-4"
            onSubmit={handleSubmit}
          >
            {isSignUp && (
              <TextField
                fullWidth
                isRequired
                name="name"
                validate={(v) =>
                  v.trim().length < 2
                    ? "Name must be at least 2 characters"
                    : null
                }
              >
                <Label>Name</Label>
                <InputGroup fullWidth>
                  <InputGroup.Prefix>
                    <Person className="size-4 text-muted" />
                  </InputGroup.Prefix>
                  <InputGroup.Input
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </InputGroup>
                <FieldError />
              </TextField>
            )}

            <TextField fullWidth isRequired name="email" type="email">
              <Label>Email</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Envelope className="size-4 text-muted" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </InputGroup>
              <FieldError />
            </TextField>

            <TextField
              fullWidth
              isRequired
              name="password"
              type={isVisible ? "text" : "password"}
              validate={(v) =>
                isSignUp && v.length < 8
                  ? "Password must be at least 8 characters"
                  : null
              }
            >
              <Label>Password</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Lock className="size-4 text-muted" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  placeholder="Your password"
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                />
                <InputGroup.Suffix className="pr-0">
                  <Button
                    isIconOnly
                    size="sm"
                    variant="ghost"
                    aria-label={isVisible ? "Hide password" : "Show password"}
                    onPress={() => setIsVisible((v) => !v)}
                  >
                    {isVisible ? (
                      <EyeSlash className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </InputGroup.Suffix>
              </InputGroup>
              <FieldError />
            </TextField>

            {/* role selection */}
            <div className="flex flex-col gap-4">
              <Label>Subscription plan</Label>
              <RadioGroup
                defaultValue="seeker"
                onChange={(value) => setRole(value)}
                name="role"
                orientation="horizontal"
              >
                <Radio value="seeker">
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    Job Seeker
                  </Radio.Content>
                </Radio>
                <Radio value="recruiter">
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    Recruiter
                  </Radio.Content>
                </Radio>
              </RadioGroup>
            </div>

            <Button type="submit" fullWidth isPending={isLoading}>
              {isLoading && <Spinner color="current" size="sm" />}
              {isSignUp ? "Sign up" : "Sign in"}
            </Button>
          </Form>

          <p className="text-center text-sm text-muted">
            {isSignUp ? "Already have an account?" : "No account?"}{" "}
            <button
              type="button"
              onClick={switchMode}
              disabled={isLoading}
              className="font-medium text-accent hover:underline"
            >
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </p>
        </Card.Content>
      </Card>
    </main>
  );
}
