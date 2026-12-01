import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useTheme } from "@mui/material/styles";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { Theme } from "@mui/material/styles";

type SnackbarSeverity = 'success' | 'error' | 'warning' | 'info';

interface SnackbarContextType {
    showSnackbar: (message: string, severity?: SnackbarSeverity) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [severity, setSeverity] = useState<SnackbarSeverity>('success');
    const theme = useTheme();

    const getAlertStyles = (severity: SnackbarSeverity, theme: Theme) => {
        switch (severity) {
            case 'error':
                return {
                    color: theme.palette.error.contrastText,
                    backgroundColor: theme.palette.error.main,
                };
            case 'warning':
                return {
                    color: theme.palette.warning.contrastText,
                    backgroundColor: theme.palette.warning.main,
                };
            case 'info':
                return {
                    color: theme.palette.info.contrastText,
                    backgroundColor: theme.palette.info.main,
                };
            default: // success
                return {
                    color: theme.palette.success.contrastText,
                    backgroundColor: theme.palette.success.main,
                };
        }
    };

    const showSnackbar = (msg: string, sev: SnackbarSeverity = 'success') => {
        setMessage(msg);
        setSeverity(sev);
        setOpen(true);
    };

    return (
        <SnackbarContext.Provider value={{ showSnackbar }}>
            {children}
            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={() => setOpen(false)}
                anchorOrigin={severity === 'error' || 'warning'
                    ? { vertical: 'top', horizontal: 'center' }
                    : { vertical: 'bottom', horizontal: 'center' }
                }
            >
                <Alert onClose={() => setOpen(false)} severity={severity} sx={{ width: '100%', ...getAlertStyles(severity, theme), fontSize: "14px" }}>
                    {message}
                </Alert>
            </Snackbar>
        </SnackbarContext.Provider>
    );
};

export const useSnackbar = (): SnackbarContextType => {
    const context = useContext(SnackbarContext);
    if (!context) {
        throw new Error('useSnackbar must be used within a SnackbarProvider');
    }
    return context;
};