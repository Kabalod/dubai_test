import { Routes, Route } from "react-router-dom";
import Auth from "@/pages/auth/Auth";
import Dashboard from "@/pages/Dashboard";
import NotFound from "@/pages/NotFound";
import { Landing } from "@/pages/landing";
import Analytics from "@/pages/analytics/Analytics";
import Policy from "@/pages/Policy/Policy";
import Layout from "@/components/Layout/Layout";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/policy" element={<Policy />} />

            {/* Routes with Header */}
            <Route element={<Layout />}>
                <Route path="/dash" element={<Dashboard />} />
                <Route path="/analytics" element={<Analytics />} />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
