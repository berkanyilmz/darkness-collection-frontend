"use client";

import Snackbar, {
    type SnackbarCloseReason,
    type SnackbarProps,
} from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export interface CustomAlertProps {
    open: boolean;
    onClose: () => void;
    message: string;
    severity?: "error" | "warning" | "info" | "success";
    autoHideDuration?: number;
    anchorOrigin?: SnackbarProps["anchorOrigin"];
}

const CustomAlert = ({
    open,
    onClose,
    message,
    severity = "info",
    autoHideDuration = 5000,
    anchorOrigin = { vertical: "bottom", horizontal: "right" },
}: CustomAlertProps) => {
    const handleClose = (
        _?: React.SyntheticEvent | Event | null,
        reason?: SnackbarCloseReason
    ) => {
        if (reason === "clickaway") {
            return;
        }
        onClose();
    };

    return (
        <Snackbar
            open={open}
            autoHideDuration={autoHideDuration}
            onClose={handleClose}
            anchorOrigin={anchorOrigin}
        >
            <Alert
                onClose={handleClose}
                severity={severity}
                variant="filled"
                sx={{ width: "100%" }}
            >
                {message}
            </Alert>
        </Snackbar>
    );
};

export default CustomAlert;
