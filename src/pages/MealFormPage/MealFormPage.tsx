import { Typography } from "@mui/material";

interface Props {
    isEdit?: boolean;
}

const MealFormPage = ({ isEdit = false }: Props) => {
    return (
        <Typography variant="h4">
            {isEdit ? "Edit meal" : "Add new meal"}
        </Typography>
    );
};

export default MealFormPage;