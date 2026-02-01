# Tailor – React Native App

A React Native (Expo) app for Android and iOS with a clean auth flow and home screen.

## Flow

1. **Login** (main) – Sign in form, "Forgot password?" link, and "Create account" option
2. **Sign up** – Choose: Sign up as **Tailor** or Sign up as **User**
3. **Sign up as Tailor** – Name, email, shop name, password
4. **Sign up as User** – Name, email, password
5. **Forgot password** – Enter email, receive reset link
6. **Reset password** – Enter new password
7. **Home** – Menu options (Profile, Orders, Bookings, Find Tailors, Settings, Help)

## Project structure

```
src/
├── components/     # Input, Button, Card
├── navigation/     # RootNavigator (stack)
├── screens/        # Login, Signup, SignupTailor, SignupUser, ForgotPassword, ResetPassword, Home
├── theme/          # colors, spacing
└── types/          # Navigation types
```

## Run

- `npm start` – Start dev server
- `npm run android` – Run on Android
- `npm run ios` – Run on iOS (macOS only)
