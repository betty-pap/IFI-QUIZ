import { Box, Button, Card, CardContent, Container, Typography } from '@mui/material'
import logo from '../assets/KYFI-logo.jpg'
import AirportShuttleRoundedIcon from '@mui/icons-material/AirportShuttleRounded';

const WelcomeScreen = ({onStart}) => {
  return (
    <Container sx={{
      background: 'linear-gradient(135deg, #577e0eff 20%, #feca52 )',
      minHeight: '100vh',
      display: 'flex', 
      alignItems: 'center',
      justifyContent: 'center'
      }}>
      <Card 
        elevation={8}
        sx={{
          maxWidth: 500,
          p: 4,
          textAlign: 'center',
          borderRadius: 4,
        }}>
        <CardContent>
          <Box 
            component='img'
            src={logo}
            alt='logo'
            sx={{ width: 120, height: 80, mb: 2, borderRadius: 3 }}
          />

          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            QUIZ
          </Typography>

          <Typography variant='body1' component="p" gutterBottom>
            Tudd meg ki az ifis lelki állatod!
          </Typography>

          <Button variant='contained' endIcon={<AirportShuttleRoundedIcon />} fullWidth size="large" sx={{py: 1.5, backgroundColor: '#577e0eff'}} 
          onClick={onStart} >
            Start!
          </Button>
        </CardContent>
      </Card>
    </Container>
  )
}

export default WelcomeScreen