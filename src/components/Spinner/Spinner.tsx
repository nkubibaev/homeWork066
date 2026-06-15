import { Box, CircularProgress } from "@mui/material";

const Spinner = () => {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
            <CircularProgress />
        </Box>
    );
};

export default Spinner;