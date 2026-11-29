"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import { RootState } from '@/store/store';
import { useRefreshMutation, useLazyMeQuery } from '@/features/auth/auth';
import { setCredentials, setUser, logOut } from '@/features/auth/slices/authSlices';
import { usePermission } from '@/hooks/usePermission';

let ongoingRefreshPromise: Promise<string> | null = null;

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const dispatch = useDispatch();

    const { accessToken, user } = useSelector((state: RootState) => state.auth);
    const { canAccess } = usePermission();

    const [refresh] = useRefreshMutation();
    const [triggerMe] = useLazyMeQuery();
    const [isCheckingSession, setIsCheckingSession] = useState(true);

    // 1. OTURUM KURTARMA VE /users/me BİLGİLERİNİ ÇEKME
    useEffect(() => {
        let isMounted = true;

        const verifySessionAndFetchProfile = async () => {
            try {
                let currentToken = accessToken;

                // Sayfa yenilendiyse (RAM'de token yoksa) çerezden yeni token al
                if (!currentToken) {
                    if (!ongoingRefreshPromise) {
                        ongoingRefreshPromise = refresh()
                            .unwrap()
                            .then((res) => res.data.accessToken)
                            .finally(() => {
                                ongoingRefreshPromise = null;
                            });
                    }
                    currentToken = await ongoingRefreshPromise;
                    dispatch(setCredentials({ accessToken: currentToken }));
                }

                // Token var ama kullanıcı profili/yetkileri yoksa (veya F5 atıldıysa) /users/me çağır
                if (currentToken) {
                    const userProfile = await triggerMe().unwrap();
                    if (isMounted) {
                        dispatch(setUser(userProfile.data));
                    }
                }
            } catch (error) {
                // Refresh token süresi bitmişse veya çerez yoksa oturumu temizle ve login'e at
                dispatch(logOut());
                router.replace('/auth/login');
                return;
            } finally {
                if (isMounted) {
                    setIsCheckingSession(false);
                }
            }
        };

        verifySessionAndFetchProfile();

        return () => {
            isMounted = false;
        };
    }, []); // Sadece ilk açılışta / F5'te çalışır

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
    if (user && !canAccess(pathname)) {
        return null;
    }

    return (
        <Box
            sx={{
                display: 'flex',
                minHeight: '100vh',
                bgcolor: 'background.default',
                color: 'text.primary',
            }}
        >
            {/* İleride oluşturacağın Sidebar bileşenini buraya koyabilirsin */}
            <Box component="main" sx={{ flex: 1, p: 3 }}>
                {children}
            </Box>
        </Box>
    );
}