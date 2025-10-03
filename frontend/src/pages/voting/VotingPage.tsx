import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  Divider,
} from '@mui/material';
import {
  HowToVote as VoteIcon,
  Add as AddIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import {
  fetchRoutines,
  fetchUserVotes,
  createVote,
  fetchVoteResults,
} from '../../store/slices/routineSlice';
import { fetchVotes } from '../../store/slices/votingSlice';
import { Vote, VoteCreateRequest } from '../../types/voting';
import { format } from 'date-fns';

const VotingPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { routines, upcomingRoutines, isLoading, error } = useAppSelector((state) => state.routine);
  const { votes } = useAppSelector((state) => state.voting);
  const { user } = useAppSelector((state) => state.auth);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRoutine, setSelectedRoutine] = useState<any>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<number>(0);

  useEffect(() => {
    dispatch(fetchRoutines());
    dispatch(fetchUserVotes());
    dispatch(fetchVotes());
  }, [dispatch]);

  const handleOpenDialog = (routine: any) => {
    setSelectedRoutine(routine);
    setSelectedCandidate(0);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedRoutine(null);
    setSelectedCandidate(0);
  };

  const handleVote = async () => {
    if (selectedRoutine && selectedCandidate) {
      await dispatch(createVote({
        routine_id: selectedRoutine.id,
        candidate_tutor_id: selectedCandidate,
      }));
      handleCloseDialog();
      dispatch(fetchRoutines());
      dispatch(fetchUserVotes());
    }
  };

  const hasUserVoted = (routineId: number) => {
    return votes.some(vote => vote.routine_id === routineId);
  };

  const getUserVote = (routineId: number) => {
    return votes.find(vote => vote.routine_id === routineId);
  };

  const getVotePercentage = (routine: any) => {
    if (routine.vote_count === 0) return 0;
    return Math.round((routine.vote_count / routine.total_votes) * 100);
  };

  const getCandidateOptions = (routine: any) => {
    // In a real implementation, this would come from the API
    // For now, we'll use the tutor as the only candidate
    return [
      { id: routine.tutor, name: routine.tutor_name }
    ];
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Voting
      </Typography>

      {error && (
        <Box mb={2}>
          <Typography color="error">{error}</Typography>
        </Box>
      )}

      {/* Voting Instructions */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            How Voting Works
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Vote for your preferred tutor for each routine. You can only vote once per routine.
            The tutor with the most votes will be selected for that routine.
          </Typography>
        </CardContent>
      </Card>

      {/* Routines Available for Voting */}
      <Box mb={4}>
        <Typography variant="h5" gutterBottom>
          Available for Voting
        </Typography>
        <Grid container spacing={3}>
          {routines
            .filter(routine => routine.selection_mode === 'vote')
            .map((routine) => {
              const userVote = getUserVote(routine.id);
              const hasVoted = hasUserVoted(routine.id);
              
              return (
                <Grid item xs={12} sm={6} md={4} key={routine.id}>
                  <Card>
                    <CardContent>
                      <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                        <Typography variant="h6" component="div">
                          {routine.subject}
                        </Typography>
                        <Chip
                          label={hasVoted ? 'Voted' : 'Vote Available'}
                          color={hasVoted ? 'success' : 'primary'}
                          size="small"
                        />
                      </Box>
                      
                      <Typography color="text.secondary" gutterBottom>
                        {format(new Date(routine.start_time), 'MMM dd, yyyy')}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {format(new Date(routine.start_time), 'HH:mm')} - {format(new Date(routine.end_time), 'HH:mm')}
                      </Typography>

                      {hasVoted && userVote && (
                        <Box mt={2}>
                          <Typography variant="body2" color="text.secondary">
                            Your vote: {userVote.candidate_tutor_name}
                          </Typography>
                        </Box>
                      )}

                      <Box display="flex" gap={1} mt={2}>
                        {!hasVoted ? (
                          <Button
                            variant="contained"
                            startIcon={<VoteIcon />}
                            onClick={() => handleOpenDialog(routine)}
                            fullWidth
                          >
                            Vote Now
                          </Button>
                        ) : (
                          <Button
                            variant="outlined"
                            startIcon={<CheckIcon />}
                            disabled
                            fullWidth
                          >
                            Already Voted
                          </Button>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* My Votes */}
      <Box>
        <Typography variant="h5" gutterBottom>
          My Votes
        </Typography>
        <Grid container spacing={3}>
          {votes.map((vote) => (
            <Grid item xs={12} sm={6} md={4} key={vote.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6" component="div">
                    {vote.routine_subject}
                  </Typography>
                  
                  <Typography color="text.secondary" gutterBottom>
                    Voted for: {vote.candidate_tutor_name}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary">
                    {format(new Date(vote.created_at), 'MMM dd, yyyy HH:mm')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {routines.filter(r => r.selection_mode === 'vote').length === 0 && !isLoading && (
        <Box textAlign="center" py={4}>
          <VoteIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No voting available
          </Typography>
          <Typography variant="body2" color="text.secondary">
            No routines are currently open for voting
          </Typography>
        </Box>
      )}

      {/* Voting Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          Vote for {selectedRoutine?.subject}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {format(new Date(selectedRoutine?.start_time || ''), 'MMM dd, yyyy HH:mm')} - {format(new Date(selectedRoutine?.end_time || ''), 'HH:mm')}
            </Typography>
            
            <FormControl fullWidth margin="normal">
              <InputLabel>Select Candidate</InputLabel>
              <Select
                value={selectedCandidate}
                onChange={(e) => setSelectedCandidate(Number(e.target.value))}
                label="Select Candidate"
              >
                {selectedRoutine && getCandidateOptions(selectedRoutine).map((candidate) => (
                  <MenuItem key={candidate.id} value={candidate.id}>
                    {candidate.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button 
            onClick={handleVote} 
            variant="contained"
            disabled={!selectedCandidate}
          >
            Submit Vote
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default VotingPage;
