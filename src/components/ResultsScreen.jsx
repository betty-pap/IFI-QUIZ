import { Box, Card, CardContent, Typography,  Button, Fade} from '@mui/material';
import { EmojiEvents } from '@mui/icons-material';

function ResultsScreen({ scores, onRestart }) {
  // Find the person with the highest score
  const getWinner = () => {
    let maxScore = -1;
    let winner = '';
    
    for (let person in scores) {
      if (scores[person] > maxScore) {
        maxScore = scores[person];
        winner = person;
      }
    }
    
    return winner;
  };

  const winner = getWinner();

  const descriptions = {
    Anna: '',
    Bogi: 'Kedves és segítőkész',
    David: 'A csendes megfigyelő. Ritkán szólal meg, de minden szava arany... amivel az esetek nagyrészében arcon fog csapni egy beszólás alkalmával, de pont ezt szeretjük benne. ',
    Kleo: '',
    Laura: '',
    Levente: '',
    Pisti: '',
    Sami: '',
    Tiszi: '', 
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #577e0eff 20%, #feca52)',
        p: 2,
      }}
    >
      <Fade in timeout={800}>
        <Card
          sx={{
            maxWidth: 500,
            width: '100%',
            borderRadius: 4,
            textAlign: 'center',
          }}
        >
          <CardContent sx={{ p: 5 }}>
            <EmojiEvents sx={{ fontSize: 80, color: '#FFD700', mb: 2 }} />
            
            <Typography variant="h6" color="text.secondary" gutterBottom>
              A lelki állatod...
            </Typography>
            
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom 
              sx={{ 
                fontWeight: 700,
                background: '#577e0eff',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 3
              }}
            >
              {winner}!
            </Typography>
            
            <Typography 
              variant="body1" 
              color="text.secondary" 
              sx={{ mb: 4, lineHeight: 1.7 }}
            >
              {descriptions[winner]}
            </Typography>

            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={onRestart}
              sx={{
                py: 1.5,
                fontSize: '1.1rem',
                textTransform: 'none',
                borderRadius: 2,
                background: 'linear-gradient(135deg, #577e0eff 30%, #feca52)',
              }}
            >
              Ezzel nem értek egyet!
            </Button>
          </CardContent>
        </Card>
      </Fade>
    </Box>
  );
}

export default ResultsScreen;