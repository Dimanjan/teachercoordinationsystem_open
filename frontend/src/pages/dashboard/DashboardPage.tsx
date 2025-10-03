import React, { useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Avatar,
} from '@mui/material';
import {
  Schedule as ScheduleIcon,
  Star as StarIcon,
  HowToVote as VoteIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { fetchUpcomingRoutines, fetchPastRoutines } from '../../store/slices/routineSlice';
import { fetchProfile } from '../../store/slices/profileSlice';
import { format } from 'date-fns';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { upcomingRoutines, pastRoutines } = useAppSelector((state) => state.routine);
  const { profileStats } = useAppSelector((state) => state.profile);

  useEffect(() => {
    dispatch(fetchUpcomingRoutines());
    dispatch(fetchPastRoutines());
    dispatch(fetchProfile());
  }, [dispatch]);

  const getAccountTypeColor = (accountType: string) => {
    switch (accountType) {
      case 'student_free':
        return 'default';
      case 'student_paid':
        return 'primary';
      case 'mentor_free':
        return 'secondary';
      case 'mentor_verified':
        return 'success';
      case 'tutor_verified':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getAccountTypeLabel = (accountType: string) => {
    switch (accountType) {
      case 'student_free':
        return 'Student (Free)';
      case 'student_paid':
        return 'Student (Paid)';
      case 'mentor_free':
        return 'Mentor (Free)';
      case 'mentor_verified':
        return 'Mentor (Verified)';
      case 'tutor_verified':
        return 'Tutor (Verified)';
      default:
        return accountType;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      {/* User Info Card */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <Avatar sx={{ mr: 2 }}>
                  <PersonIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {user?.first_name} {user?.last_name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    @{user?.username}
                  </Typography>
                </Box>
              </Box>
              <Chip
                label={getAccountTypeLabel(user?.account_type || '')}
                color={getAccountTypeColor(user?.account_type || '')}
                size="small"
              />
              {user?.is_verified_mentor && (
                <Chip
                  label="Verified Mentor"
                  color="success"
                  size="small"
                  sx={{ ml: 1 }}
                />
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Card>
                <CardContent>
                  <Box display="flex" alignItems="center">
                    <ScheduleIcon color="primary" sx={{ mr: 1 }} />
                    <Box>
                      <Typography variant="h6">{upcomingRoutines.length}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Upcoming Routines
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={() => navigate('/routines')}>
                    View All
                  </Button>
                </CardActions>
              </Card>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Card>
                <CardContent>
                  <Box display="flex" alignItems="center">
                    <StarIcon color="warning" sx={{ mr: 1 }} />
                    <Box>
                      <Typography variant="h6">
                        {profileStats?.rating_average?.toFixed(1) || 'N/A'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Average Rating
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={() => navigate('/ratings')}>
                    View Ratings
                  </Button>
                </CardActions>
              </Card>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Card>
                <CardContent>
                  <Box display="flex" alignItems="center">
                    <VoteIcon color="secondary" sx={{ mr: 1 }} />
                    <Box>
                      <Typography variant="h6">
                        {profileStats?.votes_cast || 0}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Votes Cast
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={() => navigate('/voting')}>
                    View Voting
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Upcoming Routines */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Upcoming Routines
            </Typography>
            {upcomingRoutines.length > 0 ? (
              <Grid container spacing={2}>
                {upcomingRoutines.slice(0, 3).map((routine) => (
                  <Grid item xs={12} sm={6} md={4} key={routine.id}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="h6" component="div">
                          {routine.subject}
                        </Typography>
                        <Typography color="text.secondary" gutterBottom>
                          {routine.tutor_name}
                        </Typography>
                        <Typography variant="body2">
                          {format(new Date(routine.start_time), 'MMM dd, yyyy HH:mm')} -{' '}
                          {format(new Date(routine.end_time), 'HH:mm')}
                        </Typography>
                        <Chip
                          label={routine.selection_mode}
                          size="small"
                          color={routine.selection_mode === 'vote' ? 'primary' : 'default'}
                          sx={{ mt: 1 }}
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography color="text.secondary">
                No upcoming routines scheduled.
              </Typography>
            )}
            {upcomingRoutines.length > 3 && (
              <Box mt={2} textAlign="center">
                <Button onClick={() => navigate('/routines')}>
                  View All Upcoming Routines
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <Typography color="text.secondary">
              Your recent activity will appear here as you use the system.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
