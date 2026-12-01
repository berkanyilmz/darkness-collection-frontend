"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import { RootState } from '@/store/store';
import { useLazyMeQuery } from '@/features/auth/auth';
import { setUser, logOut } from '@/features/auth/slices/authSlices';
import { usePermission } from '@/hooks/usePermission';


export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const dispatch = useDispatch();

    const { user } = useSelector((state: RootState) => state.auth);
    const { canAccess } = usePermission();

    const [triggerMe] = useLazyMeQuery();
    const [isCheckingSession, setIsCheckingSession] = useState(true);

    // 1. OTURUM DOĞRULAMA VE /users/me BİLGİLERİNİ ÇEKME
    useEffect(() => {
        let isMounted = true;

        const fetchProfile = async () => {
            try {
                const userProfile = await triggerMe().unwrap();
                if (isMounted) {
                    dispatch(setUser(userProfile.data));
                    setIsCheckingSession(false);
                }
            } catch {
                if (isMounted) {
                    dispatch(logOut());
                    router.replace('/auth/login');
                }
            }
        };

        fetchProfile();

        return () => {
            isMounted = false;
        };
    }, [dispatch, router, triggerMe]);

    // 2. SAYFA YETKİSİ (URL) KONTROLÜ
    useEffect(() => {
        if (!isCheckingSession && user) {
            if (!canAccess(pathname)) {
                router.replace('/403');
            }
        }
    }, [pathname, isCheckingSession, user, canAccess, router]);

    // Oturum kontrol edilirken ekranın flaşlamasını önle
    if (isCheckingSession) {
        return (
            <Stack
                spacing={2}
                sx={{
                    height: '100vh',
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.default',
                    color: 'text.primary',
                }}
            >
                <CircularProgress size={28} color="primary" />
                <Typography variant="body1" color="text.secondary">
                    Oturum doğrulanıyor...
                </Typography>
            </Stack>
        );
    }

    // Yetkisiz bir URL'deyse yönlendirme tamamlanana kadar içeriği gizle
    if (!user || !canAccess(pathname)) {
        return null;
    }

    return (
        <MainWrapper className={customizer.activeMode === 'dark' ? 'darkbg mainwrapper' : 'mainwrapper'}>
            <title>E-Dershane</title>
            {/* ------------------------------------------- */}
            {/* Sidebar */}
            {/* ------------------------------------------- */}
            {customizer.isHorizontal ? "" : <Sidebar />}
            {/* ------------------------------------------- */}
            {/* Main Wrapper */}
            {/* ------------------------------------------- */}
            <PageWrapper
                className="page-wrapper"
                sx={{
                    ...(customizer.isCollapse && {
                        [theme.breakpoints.up("lg")]: {
                            ml: `${customizer.MiniSidebarWidth}px`,
                        },
                    }),
                }}
            >
                {/* ------------------------------------------- */}
                {/* Header */}
                {/* ------------------------------------------- */}
                {customizer.isHorizontal ? <HorizontalHeader /> : <Header />}
                {/* PageContent */}
                {customizer.isHorizontal ? <Navigation /> : ""}
                <Container
                    sx={{
                        pt: '30px',
                        maxWidth: customizer.isLayout === "boxed" ? "lg" : "100%!important",
                    }}
                >
                    {/* ------------------------------------------- */}
                    {/* PageContent */}
                    {/* ------------------------------------------- */}

                    <Box sx={{ minHeight: "calc(100vh - 170px)" }}>
                        {/* <Outlet /> */}
                        {children}
                        {/* <Index /> */}
                    </Box>

                    {/* ------------------------------------------- */}
                    {/* End Page */}
                    {/* ------------------------------------------- */}
                </Container>
                <Customizer />
            </PageWrapper>
        </MainWrapper>
    );
}