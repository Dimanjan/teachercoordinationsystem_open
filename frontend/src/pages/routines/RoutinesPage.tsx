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
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Fab,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import {
  fetchRoutines,
  createRoutine,
  updateRoutine,
  deleteRoutine,
  voteForRoutine,
} from '../../store/slices/routineSlice';
import { Routine, RoutineCreateRequest, RoutineUpdateRequest } from '../../types/routine';
import { format } from 'date-fns';

const RoutinesPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { routines, isLoading, error } = useAppSelector((state) => state.routine);
  const { user } = useAppSelector((state) => state.auth);

  const [openDialog, setOpenDialog] = useState(false);
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null);
  const [formData, setFormData] = useState<RoutineCreateRequest>({
    subject: '',
    start_time: '',
    end_time: '',
    selection_mode: 'admin',
  });

  useEffect(() => {
    dispatch(fetchRoutines());
  }, [dispatch]);

  const handleOpenDialog = (routine?: Routine) => {
    if (routine) {
      setEditingRoutine(routine);
      setFormData({
        subject: routine.subject,
        start_time: routine.start_time,
        end_time: routine.end_time,
        selection_mode: routine.selection_mode,
      });
    } else {
      setEditingRoutine(null);
      setFormData({
        subject: '',
        start_time: '',
        end_time: '',
        selection_mode: 'admin',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingRoutine(null);
  };

  const handleSubmit = async () => {
    if (editingRoutine) {
      await dispatch(updateRoutine({ id: editingRoutine.id, data: formData }));
    } else {
      await dispatch(createRoutine(formData));
    }
    handleCloseDialog();
    dispatch(fetchRoutines());
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this routine?')) {
      await dispatch(deleteRoutine(id));
      dispatch(fetchRoutines());
    }
  };

  const handleVote = async (routineId: number, candidateTutorId: number) => {
    await dispatch(voteForRoutine({ routineId, candidateTutorId }));
    dispatch(fetchRoutines());
  };

  const canEditRoutine = (routine: Routine) => {
    // Only allow editing if user is the tutor or has admin privileges
    return user?.id === routine.tutor || user?.is_staff;
  };

  const canVoteRoutine = (routine: Routine) => {
    // Students can vote on routines with vote selection mode
    return routine.selection_mode === 'vote' && user?.is_student;
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Routines</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Create Routine
        </Button>
      </Box>

      {error && (
        <Box mb={2}>
          <Typography color="error">{error}</Typography>
        </Box>
      )}

      <Grid container spacing={3}>
        {routines.map((routine) => (
          <Grid item xs={12} sm={6} md={4} key={routine.id}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                  <Typography variant="h6" component="div">
                    {routine.subject}
                  </Typography>
                  <Chip
                    label={routine.selection_mode}
                    color={routine.selection_mode === 'vote' ? 'primary' : 'default'}
                    size="small"
                  />
                </Box>
                
                <Typography color="text.secondary" gutterBottom>
                  Tutor: {routine.tutor_name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary">
                  {format(new Date(routine.start_time), 'MMM dd, yyyy')}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {format(new Date(routine.start_time), 'HH:mm')} - {format(new Date(routine.end_time), 'HH:mm')}
                </Typography>

                {routine.selection_mode === 'vote' && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Votes: {routine.vote_count}
                  </Typography>
                )}

                <Box display="flex" gap={1} mt={2}>
                  {canEditRoutine(routine) && (
                    <>
                      <IconButton
                        size="small"
                        onClick={() => handleOpenDialog(routine)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDelete(routine.id)}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </>
                  )}
                  
                  {canVoteRoutine(routine) && (
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => handleVote(routine.id, routine.tutor)}
                    >
                      Vote
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {routines.length === 0 && !isLoading && (
        <Box textAlign="center" py={4}>
          <ScheduleIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No routines found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Create your first routine to get started
          </Typography>
        </Box>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingRoutine ? 'Edit Routine' : 'Create Routine'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="Subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Start Time"
              type="datetime-local"
              value={formData.start_time}
              onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              label="End Time"
              type="datetime-local"
              value={formData.end_time}
              onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Selection Mode</InputLabel>
              <Select
                value={formData.selection_mode}
                onChange={(e) => setFormData({ ...formData, selection_mode: e.target.value as 'admin' | 'vote' })}
                label="Selection Mode"
              >
                <MenuItem value="admin">Admin Selection</MenuItem>
                <MenuItem value="vote">Vote Selection</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingRoutine ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default RoutinesPage;
