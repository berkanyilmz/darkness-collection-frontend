import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CustomizerState {
    SidebarWidth: number;
    MiniSidebarWidth: number;
    TopbarHeight: number;
    isCollapse: boolean;
    isSidebarHover: boolean;
    isMobileSidebar: boolean;
}

const initialState: CustomizerState = {
    SidebarWidth: 270,
    MiniSidebarWidth: 80,
    TopbarHeight: 72,
    isCollapse: false,
    isSidebarHover: false,
    isMobileSidebar: false,
};

export const CustomizerSlice = createSlice({
    name: "customizer",
    initialState,
    reducers: {
        toggleSidebar: (state) => {
            state.isCollapse = !state.isCollapse;
        },
        hoverSidebar: (state, action: PayloadAction<boolean>) => {
            state.isSidebarHover = action.payload;
        },
        toggleMobileSidebar: (state) => {
            state.isMobileSidebar = !state.isMobileSidebar;
        },
        setMobileSidebar: (state, action: PayloadAction<boolean>) => {
            state.isMobileSidebar = action.payload;
        },
    },
});

export const {
    toggleSidebar,
    hoverSidebar,
    toggleMobileSidebar,
    setMobileSidebar,
} = CustomizerSlice.actions;

export default CustomizerSlice.reducer;
