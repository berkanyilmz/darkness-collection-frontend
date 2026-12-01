"use client";

import React, { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import CustomAlert from "@/app/components/shared/Alert/CustomAlert";

type SnackbarSeverity = "success" | "error" | "warning" | "info";

interface SnackbarContextType {
    showSnackbar: (message: string, severity?: SnackbarSeverity) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [severity, setSeverity] = useState<SnackbarSeverity>("success");

    const showSnackbar = useCallback((msg: string, sev: SnackbarSeverity = "success") => {
        setMessage(msg);
        setSeverity(sev);
        setOpen(true);
    }, []);

    const isTopAlert = severity === "error" || severity === "warning";

    return (
        <SnackbarContext.Provider value={{ showSnackbar }}>
            {children}
            <CustomAlert
                open={open}
                message={message}
                severity={severity}
                autoHideDuration={4000}
                onClose={() => setOpen(false)}
                anchorOrigin={
                    isTopAlert
                        ? { vertical: "top", horizontal: "center" }
                        : { vertical: "bottom", horizontal: "right" }
                }
            />
        </SnackbarContext.Provider>
    );
};

export const useSnackbar = (): SnackbarContextType => {
    const context = useContext(SnackbarContext);
    if (!context) {
        throw new Error("useSnackbar must be used within a SnackbarProvider");
    }
    return context;
};
