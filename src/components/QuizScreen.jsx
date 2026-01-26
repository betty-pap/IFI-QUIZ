import { useState } from 'react';
import { Box, Card, CardContent, Typography, Button, LinearProgress, Stack, Fade} from '@mui/material';
import { questions } from '../questions';

function QuizScreen({ scores, setScores, onComplete }) { 
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    // Add points from selected answer to scores
    const newScores = { ...scores };
    for (let person in selectedAnswer.points) {
      newScores[person] += selectedAnswer.points[person];
    }
    setScores(newScores);

    // Move to next question or finish
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null); // Reset selection
    } else {
      onComplete(); // Go to results screen
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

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
      <Card
        sx={{
          maxWidth: 600,
          width: '100%',
          borderRadius: 4,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* Progress bar */}
          <Box sx={{ mb: 3 }}>
            {/* <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Question {currentQuestion + 1} of {questions.length}
            </Typography> */}
            <LinearProgress 
              variant="determinate" 
              value={progress}
              color='success'
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>

          {/* Question */}
          <Fade in key={currentQuestion} timeout={500}>
            <Box>
              <Typography 
                variant="h4" 
                component="h4" 
                gutterBottom 
                sx={{ mb: 4, fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.6rem', }}
              >
                {questions[currentQuestion].question}
              </Typography>

              {/* Answer buttons */}
              <Stack spacing={2} sx={{ mb: 3 }}>
                {questions[currentQuestion].answers.map((answer, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === answer ? "contained" : "outlined"}
                    size="large"
                    onClick={() => handleAnswerSelect(answer)}
                    sx={{
                      py: 2,
                      textTransform: 'none',
                      fontSize: '1rem',
                      justifyContent: 'center',
                      borderRadius: 2,
                      transition: 'all 0.2s',
                      borderColor: '#577e0eff',
                      color: selectedAnswer === answer ? 'white' : '#577e0eff',
                      backgroundColor: selectedAnswer === answer ? '#577e0eff' : 'transparent',
                    }}
                  >
                    {answer.text}
                  </Button>
                ))}
              </Stack>

              {/* Next button (only shows after selecting answer) */}
              {selectedAnswer && (
                <Fade in>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={handleNext}
                    sx={{
                      py: 1.5,
                      fontSize: '1.1rem',
                      textTransform: 'none',
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #577e0eff 40%, #feca52)',
                    }}
                  >
                    {currentQuestion < questions.length - 1 ? 'Következő' : 'Lássuk az eredményt!'}
                  </Button>
                </Fade>
              )}
            </Box>
          </Fade>
        </CardContent>
      </Card>
    </Box>
  );
}

export default QuizScreen;