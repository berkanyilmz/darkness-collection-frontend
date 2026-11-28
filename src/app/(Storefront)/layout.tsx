import Box from "@mui/material/Box";
import Header from "@/app/(Storefront)/StorefrontLayout/header"

export default function StorefrontLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.default",
                color: "text.primary",
            }}
        >
            <Header />
            <Box component="main" sx={{ flex: 1 }}>
                {children}
            </Box>
        </Box>
    );
}
