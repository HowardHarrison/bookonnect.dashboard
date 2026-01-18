import { Box, Button, TextField, Typography } from "@mui/material"
import { useState } from "react"

export const LogIn = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        console.log('');
    }
    
    return(
        <Box
        sx={{
            minHeight:'100vh',
            width:'100%',
        }}>
        <Box
        sx={{
            maxWidth:'800px',
            mx:'auto',
            backgroundColor:'#f0f0f0',
            borderRadius:3
        }}
        >
            <Typography>Log In Form</Typography>
            <Typography>Welcome from Bookonnect Dashboard</Typography>
            <TextField fullWidth size="small" label="Email" margin="normal" onChange={e => setEmail(e.target.value)} />
            <TextField
              fullWidth
              size="small"
              label="Password"
              margin="normal"
              type="password"
              onChange={e => setPassword(e.target.value)}
            />

            <Button
              fullWidth
              size="small"
              variant="contained"
              sx={{
                mt: 2,
                mb: 2,
                bgcolor: "#E91E63",
                "&:hover": { bgcolor: "#D81B60" },
              }}
              onClick={handleLogin}
            >
              Sign in
            </Button>
        </Box>
        </Box>
    )
}