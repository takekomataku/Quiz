import { Button, Grid } from "@mui/material";

export default function MaterialGrid(){
    return(
        <Grid container spacing={2}>
            {/* 1が8px */}
            <Grid size={6} > 
                {/* 12分割しているので半分 */}
                <Button variant="contained" fullWidth>1</Button>
            </Grid>

            <Grid size={3} >
                <Button variant="contained" fullWidth>2</Button>
            </Grid>

            <Grid size={3} >
                <Button variant="contained" fullWidth>3</Button>
            </Grid>

            <Grid size={12} >
                <Button variant="contained" fullWidth>4</Button>
            </Grid>
        </Grid>
    );
}