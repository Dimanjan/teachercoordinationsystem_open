import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Rating as MuiRating,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Star as StarIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import {
  fetchRatings,
  fetchMentors,
  createRating,
  updateRating,
  deleteRating,
  fetchReceivedRatings,
} from '../../store/slices/ratingSlice';
import { Rating, RatingCreateRequest, RatingUpdateRequest } from '../../types/rating';
import { format } from 'date-fns';

const RatingsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { ratings, receivedRatings, isLoading, error } = useAppSelector((state) => state.rating);
  const { mentors } = useAppSelector((state) => state.profile);
  const { user } = useAppSelector((state) => state.auth);

  const [openDialog, setOpenDialog] = useState(false);
  const [editingRating, setEditingRating] = useState<Rating | null>(null);
  const [formData, setFormData] = useState<RatingCreateRequest>({
    mentor_id: 0,
    score: 5,
    review: '',
  });

  useEffect(() => {
    dispatch(fetchRatings());
    dispatch(fetchMentors());
    dispatch(fetchReceivedRatings());
  }, [dispatch]);

  const handleOpenDialog = (rating?: Rating) => {
    if (rating) {
      setEditingRating(rating);
      setFormData({
        mentor_id: rating.mentor_id,
        score: rating.score,
        review: rating.review,
      });
    } else {
      setEditingRating(null);
      setFormData({
        mentor_id: 0,
        score: 5,
        review: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingRating(null);
  };

  const handleSubmit = async () => {
    if (editingRating) {
      const updateData: RatingUpdateRequest = {
        score: formData.score,
        review: formData.review,
      };
      await dispatch(updateRating({ id: editingRating.id, data: updateData }));
    } else {
      await dispatch(createRating(formData));
    }
    handleCloseDialog();
    dispatch(fetchRatings());
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this rating?')) {
      await dispatch(deleteRating(id));
      dispatch(fetchRatings());
    }
  };

  const canEditRating = (rating: Rating) => {
    return user?.id === rating.student_id;
  };

  const getMentorName = (mentorId: number) => {
    const mentor = mentors.find(m => m.user_id === mentorId);
    return mentor ? `${mentor.user?.first_name} ${mentor.user?.last_name}` : 'Unknown Mentor';
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Ratings</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Rate Mentor
        </Button>
      </Box>

      {error && (
        <Box mb={2}>
          <Typography color="error">{error}</Typography>
        </Box>
      )}

      {/* My Ratings */}
      <Box mb={4}>
        <Typography variant="h5" gutterBottom>
          My Ratings
        </Typography>
        <Grid container spacing={3}>
          {ratings.map((rating) => (
            <Grid item xs={12} sm={6} md={4} key={rating.id}>
              <Card>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                    <Typography variant="h6" component="div">
                      {getMentorName(rating.mentor_id)}
                    </Typography>
                    <MuiRating value={rating.score} readOnly size="small" />
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {rating.review}
                  </Typography>
                  
                  <Typography variant="caption" color="text.secondary">
                    {format(new Date(rating.created_at), 'MMM dd, yyyy')}
                  </Typography>

                  {canEditRating(rating) && (
                    <Box display="flex" gap={1} mt={2}>
                      <Button
                        size="small"
                        startIcon={<EditIcon />}
                        onClick={() => handleOpenDialog(rating)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        startIcon={<DeleteIcon />}
                        onClick={() => handleDelete(rating.id)}
                      >
                        Delete
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Received Ratings */}
      <Box>
        <Typography variant="h5" gutterBottom>
          Ratings Received
        </Typography>
        <Grid container spacing={3}>
          {receivedRatings.map((rating) => (
            <Grid item xs={12} sm={6} md={4} key={rating.id}>
              <Card>
                <CardContent>
                  <Box display="flex" alignItems="center" mb={2}>
                    <Avatar sx={{ mr: 2 }}>
                      <StarIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" component="div">
                        {rating.student_id}
                      </Typography>
                      <MuiRating value={rating.score} readOnly size="small" />
                    </Box>
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {rating.review}
                  </Typography>
                  
                  <Typography variant="caption" color="text.secondary">
                    {format(new Date(rating.created_at), 'MMM dd, yyyy')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {ratings.length === 0 && receivedRatings.length === 0 && !isLoading && (
        <Box textAlign="center" py={4}>
          <StarIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No ratings found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Rate a mentor to get started
          </Typography>
        </Box>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingRating ? 'Edit Rating' : 'Rate Mentor'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <FormControl fullWidth margin="normal">
              <InputLabel>Mentor</InputLabel>
              <Select
                value={formData.mentor_id}
                onChange={(e) => setFormData({ ...formData, mentor_id: Number(e.target.value) })}
                label="Mentor"
                disabled={!!editingRating}
              >
                {mentors.map((mentor) => (
                  <MenuItem key={mentor.id} value={mentor.user_id}>
                    {mentor.user?.first_name} {mentor.user?.last_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <Box sx={{ mt: 2, mb: 2 }}>
              <Typography component="legend">Rating</Typography>
              <MuiRating
                value={formData.score}
                onChange={(event, newValue) => {
                  setFormData({ ...formData, score: newValue || 5 });
                }}
                size="large"
              />
            </Box>
            
            <TextField
              fullWidth
              label="Review"
              multiline
              rows={4}
              value={formData.review}
              onChange={(e) => setFormData({ ...formData, review: e.target.value })}
              margin="normal"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingRating ? 'Update' : 'Submit'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default RatingsPage;
