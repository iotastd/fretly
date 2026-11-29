import { createBrowserRouter } from "react-router";
import { AppProvider, AuthProvider } from "@providers";
import {
    LandingPage,
    ProjectEditorMainPage,
    ProjectListPage,
    ProjectViewPage,
    UserProfileViewPage,
    AuthLayout,
    EditorSetingsLayout,
    LoginPage,
    RegisterPage,
    UserProfileEditPage,
    UserSettingsLayout,
    ProjectEditorLayout
} from "@features";
import { AppLayout } from "@layouts";

export const appRoutes = createBrowserRouter([
    {
        path: "/",
        element: <AppProvider />,
        children: [
            {
                index: true,
                element: <LandingPage />
            },
            {
                path: "/",
                element: <AppLayout />,
                children: [
                    {
                        path: "/projects",
                        element: <ProjectListPage />
                    },
                    {
                        path: "/users/:username",
                        element: <UserProfileViewPage />
                    }
                ]
            },
            {
                path: "/projects/:projectId",
                element: <ProjectViewPage />
            },
            {
                path: "/projects/:projectId/edit",
                element: <ProjectEditorLayout />,
                children: [
                    {
                        index: true,
                        element: <ProjectEditorMainPage />
                    }
                ]
            },
            {
                element: <AuthProvider />,
                children: [
                    {
                        path: "/login",
                        element: <LoginPage />
                    },
                    {
                        path: "/register",
                        element: <RegisterPage />
                    }
                ]
            },
            {
                path: "/users/:username",
                element: <UserProfileViewPage />
            },
            {
                path: "/users/:username/edit",
                element: <UserProfileEditPage />
            },
            {
                path: "/users/:username/settings",
                element: <UserSettingsLayout />,
                children: []
            },
        ]
    }
]);