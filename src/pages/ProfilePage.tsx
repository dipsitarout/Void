import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Button,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  Person as PersonIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
  Language as LanguageIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Agriculture as AgricultureIcon,
  CalendarToday as CalendarIcon,
  Logout as LogoutIcon,
  Help as HelpIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import { authService } from '../services/AuthService';

const ProfilePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { mode } = useTheme();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editField, setEditField] = useState('');
  const [editValue, setEditValue] = useState('');
  const [editMode, setEditMode] = useState(false);

  const currentUser = authService.getCurrentUser();

  const [profileData, setProfileData] = useState({
    name: currentUser?.displayName || 'Demo User',
    phone: currentUser?.phoneNumber || '+91 9876543210',
    email: 'demo@krisideep.com',
    location: 'Punjab, India',
    joinDate: 'January 2024',
    farmingExperience: '5+ years',
    crops: ['Rice', 'Wheat', 'Maize'],
  });

  const handleEdit = (field: string, value: string) => {
    setEditField(field);
    setEditValue(value);
    setEditDialogOpen(true);
  };

  const handleSave = () => {
    setProfileData(prev => ({ ...prev, [editField]: editValue }));
    setEditDialogOpen(false);
  };

  const handleLogout = () => {
    authService.signOut();
    window.location.href = '/login';
  };

  const isDark = mode === 'dark';
  const accentColor = isDark ? '#90ee90' : '#1e7d32';

  const profileStats = [
    { label: 'Crops Analyzed', value: '150+', icon: <AgricultureIcon /> },
    { label: 'Diseases Detected', value: '25+', icon: <AgricultureIcon /> },
    { label: 'Recommendations', value: '50+', icon: <AgricultureIcon /> },
    { label: 'Experience', value: profileData.farmingExperience, icon: <CalendarIcon /> },
  ];

  const motionSettings = {
    whileHover: { scale: 1.02, boxShadow: `0px 4px 20px ${accentColor}40` },
    transition: { duration: 0.3 },
  };

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography
        variant="h4"
        align="center"
        sx={{
          fontWeight: 'bold',
          color: accentColor,
          mb: 4,
          textShadow: isDark ? '0 0 8px rgba(144,238,144,0.3)' : '0 0 3px rgba(0,128,0,0.2)',
        }}
      >
        🌾 Profile Dashboard
      </Typography>

      <Grid container spacing={4}>
        {/* Left Card */}
        <Grid item xs={12} md={4}>
          <motion.div {...motionSettings}>
            <Card
              elevation={4}
              sx={{
                textAlign: 'center',
                p: 3,
                borderRadius: 4,
                bgcolor: isDark ? 'background.default' : '#f9f9f9',
                border: `1px solid ${accentColor}40`,
              }}
            >
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  mx: 'auto',
                  mb: 2,
                  bgcolor: accentColor,
                  color: isDark ? '#000' : '#fff',
                  fontSize: '3rem',
                }}
              >
                {profileData.name.charAt(0).toUpperCase()}
              </Avatar>
              <Typography variant="h5" fontWeight="bold">
                {profileData.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Member since {profileData.joinDate}
              </Typography>

              <Button
                variant="outlined"
                sx={{
                  mb: 2,
                  borderColor: accentColor,
                  color: accentColor,
                  '&:hover': { bgcolor: accentColor, color: isDark ? '#000' : '#fff' },
                }}
                startIcon={<EditIcon />}
                onClick={() => setEditMode(!editMode)}
              >
                {editMode ? 'Cancel' : 'Edit Profile'}
              </Button>

              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Primary Crops:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                  {profileData.crops.map((crop, i) => (
                    <Chip
                      key={i}
                      label={crop}
                      sx={{
                        bgcolor: isDark ? `${accentColor}20` : `${accentColor}15`,
                        color: accentColor,
                        border: `1px solid ${accentColor}`,
                        '&:hover': { bgcolor: accentColor, color: isDark ? '#000' : '#fff' },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Card>
          </motion.div>
        </Grid>

        {/* Right Section */}
        <Grid item xs={12} md={8}>
          <motion.div {...motionSettings}>
            <Card
              elevation={4}
              sx={{
                p: 3,
                borderRadius: 4,
                bgcolor: isDark ? 'background.default' : '#fff',
                border: `1px solid ${accentColor}30`,
              }}
            >
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Farming Statistics
              </Typography>
              <Grid container spacing={2}>
                {profileStats.map((stat, i) => (
                  <Grid item xs={6} sm={3} key={i}>
                    <Paper
                      elevation={2}
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: isDark ? 'background.paper' : '#f6f6f6',
                        transition: '0.3s',
                        '&:hover': { bgcolor: `${accentColor}15` },
                      }}
                    >
                      <Box sx={{ color: accentColor, mb: 1 }}>{stat.icon}</Box>
                      <Typography variant="h6" fontWeight="bold">
                        {stat.value}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Card>
          </motion.div>
        </Grid>

        {/* Quick Links */}
        <Grid item xs={12}>
          <motion.div {...motionSettings}>
            <Card
              elevation={4}
              sx={{
                p: 3,
                borderRadius: 4,
                textAlign: 'center',
                bgcolor: isDark ? 'background.default' : '#fff',
                border: `1px solid ${accentColor}30`,
              }}
            >
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Quick Links
              </Typography>
              <Grid container spacing={2} justifyContent="center">
                {[
                  { label: 'Government Schemes', path: '/schemes' },
                  { label: 'Financial Advisory', path: '/finance' },
                  { label: 'Farmer Community', path: '/community' },
                  { label: 'Knowledge & FAQs', path: '/knowledge' },
                  { label: 'Contact Support', path: '/support' },
                ].map((item, i) => (
                  <Grid item xs={12} sm={6} md={2.4} key={i}>
                    <Button
                      fullWidth
                      variant="outlined"
                      sx={{
                        borderColor: accentColor,
                        color: accentColor,
                        borderRadius: 3,
                        fontWeight: 'bold',
                        '&:hover': {
                          bgcolor: accentColor,
                          color: isDark ? '#000' : '#fff',
                          transform: 'scale(1.05)',
                          transition: '0.3s',
                        },
                      }}
                      onClick={() => (window.location.href = item.path)}
                    >
                      {item.label}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit {editField}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label={editField}
            fullWidth
            variant="outlined"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)} startIcon={<CancelIcon />}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            startIcon={<SaveIcon />}
            sx={{ bgcolor: accentColor, color: isDark ? '#000' : '#fff' }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProfilePage;
