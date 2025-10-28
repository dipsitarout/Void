import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Box,
  Typography,
  Grid,
  Avatar,
  Paper,
  Button,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Speed as SpeedIcon,
  Security as SecurityIcon,
  Star as StarIcon,
  Agriculture as EcoIcon,
  CameraAlt as CameraIcon,
  Sensors as SensorsIcon,
  Analytics as AnalyticsIcon,
  AccountBalance as AccountBalanceIcon,
  AttachMoney as AttachMoneyIcon,
  Forum as ForumIcon,
  Help as HelpIcon,
} from '@mui/icons-material';
import { statsService, type LiveStats } from '../services/StatsService';
import { useTheme as useCustomTheme } from '../contexts/ThemeContext';

// Motion components
const MotionBox = motion(Box);
const MotionPaper = motion(Paper);

// 🌟 Feature Card
const FeatureCard = ({ icon, title, description, color, delay, onClick }: any) => (
  <MotionPaper
    whileHover={{ scale: 1.08, y: -8 }}
    transition={{
      type: 'spring',
      stiffness: 200,
      damping: 15,
      delay: delay / 1000,
    }}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    onClick={onClick}
    sx={{
      cursor: 'pointer',
      textAlign: 'center',
      p: 4,
      borderRadius: 5,
      position: 'relative',
      overflow: 'hidden',
      background: `linear-gradient(135deg, ${color}99, ${color}33)`,
      border: `1px solid ${color}70`,
      boxShadow: `0 6px 25px ${color}40`,
      color: '#fff',
      transition: 'all 0.4s ease-in-out',
      '&:hover': {
        boxShadow: `0 12px 40px ${color}80`,
        transform: 'translateY(-5px) scale(1.05)',
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: '-75%',
        width: '50%',
        height: '100%',
        background: `linear-gradient(90deg, transparent, ${color}55, transparent)`,
        transform: 'skewX(-25deg)',
        transition: 'all 0.7s ease',
      },
      '&:hover::before': {
        left: '125%',
      },
    }}
  >
    <motion.div whileHover={{ rotate: 5, scale: 1.15 }}>
      <Avatar
        sx={{
          bgcolor: `${color}33`,
          mx: 'auto',
          mb: 2,
          width: 70,
          height: 70,
          border: `2px solid ${color}AA`,
          boxShadow: `0 4px 14px ${color}55`,
        }}
      >
        {icon}
      </Avatar>
    </motion.div>
    <Typography variant="h6" fontWeight="bold">
      {title}
    </Typography>
    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', mt: 1 }}>
      {description}
    </Typography>
  </MotionPaper>
);

// 🌈 Stat Card
const StatCard = ({ icon: Icon, value, label, gradient, delay }: any) => (
  <MotionPaper
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay / 1000, duration: 0.6 }}
    sx={{
      p: 3,
      borderRadius: 4,
      background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
      color: '#fff',
      textAlign: 'center',
      boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
    }}
  >
    <motion.div whileHover={{ scale: 1.1 }}>
      <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mx: 'auto', mb: 1 }}>
        <Icon />
      </Avatar>
      <Typography variant="h5" fontWeight="bold">{value}</Typography>
      <Typography variant="body2" sx={{ opacity: 0.9 }}>{label}</Typography>
    </motion.div>
  </MotionPaper>
);

// 🌾 Home Page
const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { mode } = useCustomTheme();
  const [liveStats, setLiveStats] = useState<LiveStats | null>(null);
  const previousRef = useRef<LiveStats | null>(null);

  useEffect(() => {
    const unsub = statsService.subscribe((s) => {
      setLiveStats((curr) => {
        previousRef.current = curr;
        return s;
      });
    });
    return unsub;
  }, []);

  const formatNum = (n: number) => (n >= 1000 ? `${Math.round(n / 100) / 10}K+` : `${n}`);
  const formatted = liveStats
    ? {
        farmersHelped: formatNum(liveStats.farmersHelped),
        accuracyRate: `${liveStats.accuracyRate.toFixed(1)}%`,
        supportAvailable: '24/7',
        cropsAnalyzed: formatNum(liveStats.cropsAnalyzed),
      }
    : { farmersHelped: '—', accuracyRate: '—', supportAvailable: '—', cropsAnalyzed: '—' };

  const features = [
    { icon: <EcoIcon />, title: t('get_crop_advice'), description: t('crop_advice_description'), color: '#00C9A7', path: '/crop-advice' },
    { icon: <CameraIcon />, title: t('crop_disease_detection'), description: t('disease_detection_description'), color: '#FF6B6B', path: '/disease-detection' },
    { icon: <SensorsIcon />, title: t('iot_dashboard'), description: t('iot_dashboard_description'), color: '#007BFF', path: '/iot-dashboard' },
    { icon: <AnalyticsIcon />, title: t('analytics_dashboard'), description: t('analytics_dashboard_description'), color: '#7F00FF', path: '/analytics' },
    { icon: <AccountBalanceIcon />, title: t('government_schemes'), description: t('government_schemes_description'), color: '#FFB300', path: '/government-schemes' },
    { icon: <AttachMoneyIcon />, title: t('financial_advisory'), description: t('financial_advisory_description'), color: '#00B4D8', path: '/financial-advisory' },
    { icon: <ForumIcon />, title: t('farmer_community'), description: t('farmer_community_description'), color: '#FF4081', path: '/farmer-community' },
    { icon: <HelpIcon />, title: t('knowledge_faqs'), description: t('knowledge_faqs_description'), color: '#9E9E9E', path: '/knowledge' },
  ];

  return (
    <MotionBox
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      sx={{
        py: 8,
        px: 4,
        minHeight: '100vh',
        background: mode === 'dark'
          ? 'linear-gradient(180deg, #0a192f, #0d1b2a)'
          : 'linear-gradient(180deg, #f5f7fa, #e4ebf5)',
      }}
    >
      {/* Header */}
      <Box textAlign="center" mb={8}>
        <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <Typography variant="h3" fontWeight="bold" sx={{ color: mode === 'dark' ? '#fff' : '#111' }}>
            🌾 {t('welcome')}
          </Typography>
          <Typography variant="h6" color="text.secondary" mt={1}>
            {t('home_description')}
          </Typography>
        </motion.div>
      </Box>

      {/* Live Stats */}
      <Grid container spacing={3} mb={8}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard icon={TrendingUpIcon} value={formatted.farmersHelped} label={t('farmers_helped')} gradient={{ from: '#43A047', to: '#66BB6A' }} delay={100} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard icon={SpeedIcon} value={formatted.accuracyRate} label={t('accuracy_rate')} gradient={{ from: '#1E88E5', to: '#42A5F5' }} delay={200} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard icon={SecurityIcon} value={formatted.supportAvailable} label={t('support_available')} gradient={{ from: '#8E24AA', to: '#AB47BC' }} delay={300} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard icon={StarIcon} value={formatted.cropsAnalyzed} label={t('crops_analyzed')} gradient={{ from: '#FB8C00', to: '#FFB300' }} delay={400} />
        </Grid>
      </Grid>

      {/* Features */}
      <Typography variant="h4" fontWeight="bold" textAlign="center" mb={4}>
        ✨ {t('our_features')}
      </Typography>
      <Grid container spacing={3}>
        {features.map((f, i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <FeatureCard {...f} delay={i * 150} onClick={() => navigate(f.path)} />
          </Grid>
        ))}
      </Grid>

      {/* CTA */}
      <Box textAlign="center" mt={10}>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
          <Typography variant="h5" mb={2}>{t('ready_to_start')}</Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: 50,
              background: 'linear-gradient(90deg, #00C9FF, #92FE9D)',
              fontWeight: 'bold',
              transition: 'all 0.3s',
              '&:hover': { transform: 'scale(1.08)', boxShadow: '0 10px 25px rgba(0,201,255,0.4)' },
            }}
            onClick={() => navigate('/signup')}
          >
            {t('get_started_now')}
          </Button>
        </motion.div>
      </Box>
    </MotionBox>
  );
};

export default HomePage;
