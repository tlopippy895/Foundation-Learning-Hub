import React, { useState, useEffect } from 'react';
import { UserRole, Pupil, Lesson, PupilProgress, LessonPhase, TeacherId, ParentProfile, VoicePattern } from './types';
import { fetchPupils, fetchLessons, fetchPupilProgress, recordLessonProgress, updatePupilTeacher, updatePupilVoicePattern } from './services/api';
import { speechService } from './services/speech';
import { Navbar } from './components/common/Navbar';
import { LandingPage } from './components/landing/LandingPage';
import { ParentAuth } from './components/auth/ParentAuth';
import { ChildHome } from './components/child/ChildHome';
import { LessonPlayer } from './components/child/LessonPlayer';
import { PupilProgressView } from './components/child/PupilProgressView';
import { SubjectLessonBrowser } from './components/child/SubjectLessonBrowser';
import { ParentDashboard } from './components/parent/ParentDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { SubscriptionModal } from './components/payment/SubscriptionModal';
import { TEACHERS } from './data/teachers';

type ExtendedViewRole = UserRole | 'landing' | 'parent_auth';

export default function App() {
  const [currentRole, setCurrentRole] = useState<ExtendedViewRole>('landing');
  const [pupils, setPupils] = useState<Pupil[]>([]);
  const [activePupil, setActivePupil] = useState<Pupil | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [progress, setProgress] = useState<PupilProgress[]>([]);
  const [parentProfile, setParentProfile] = useState<ParentProfile | null>(null);
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'register'>('login');

  // Child view navigation state
  const [childView, setChildView] = useState<'home' | 'lesson_player' | 'progress_view' | 'curriculum_browser'>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [lessonInitialPhase, setLessonInitialPhase] = useState<LessonPhase>('welcome_revision');

  // Subscription modal state
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  // Audio mute state
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Initialize data on mount
  useEffect(() => {
    async function loadData() {
      const [fetchedPupils, fetchedLessons, fetchedProgress] = await Promise.all([
        fetchPupils(),
        fetchLessons(),
        fetchPupilProgress(),
      ]);

      setPupils(fetchedPupils);
      if (fetchedPupils.length > 0) {
        setActivePupil(fetchedPupils[0]);
      }
      setLessons(fetchedLessons);
      setProgress(fetchedProgress);
    }
    loadData();
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    speechService.setMuted(nextMuted);
  };

  const handleStartLesson = (lesson: Lesson, mode: 'full' | 'practice' = 'full') => {
    setActiveLesson(lesson);
    setLessonInitialPhase(mode === 'practice' ? 'guided_practice' : 'welcome_revision');
    setChildView('lesson_player');
  };

  const handleLessonComplete = (savedProgress: PupilProgress) => {
    setProgress((prev) => {
      const filtered = prev.filter(
        (p) => !(p.pupilId === savedProgress.pupilId && p.lessonId === savedProgress.lessonId)
      );
      return [...filtered, savedProgress];
    });
  };

  const handleUpdatePupilTeacher = (teacherId: TeacherId) => {
    if (!activePupil) return;
    const updatedPupil: Pupil = {
      ...activePupil,
      selectedTeacherId: teacherId,
    };
    setActivePupil(updatedPupil);
    setPupils((prev) => prev.map((p) => (p.id === updatedPupil.id ? updatedPupil : p)));
    updatePupilTeacher(activePupil.id, teacherId);
  };

  const handleUpdatePupilVoicePattern = (voicePattern: VoicePattern) => {
    speechService.setVoicePattern(voicePattern);
    if (!activePupil) return;
    const updatedPupil: Pupil = {
      ...activePupil,
      voicePattern,
    };
    setActivePupil(updatedPupil);
    setPupils((prev) => prev.map((p) => (p.id === updatedPupil.id ? updatedPupil : p)));
    updatePupilVoicePattern(activePupil.id, voicePattern);
  };

  const handlePupilAdded = (newPupil: Pupil) => {
    setPupils((prev) => [...prev, newPupil]);
    setActivePupil(newPupil);
    if (newPupil.voicePattern) {
      speechService.setVoicePattern(newPupil.voicePattern);
    }
  };

  const handleParentAuthSuccess = (profile: ParentProfile, newPupil?: Pupil) => {
    setParentProfile(profile);
    if (newPupil) {
      handlePupilAdded(newPupil);
    }
    setCurrentRole('parent');
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthInitialMode(mode);
    setCurrentRole('parent_auth');
  };

  return (
    <div className="min-h-screen bg-[#E3F2FD] flex flex-col font-sans text-[#2D3748] antialiased selection:bg-amber-200">
      {/* Top Navbar with Philosophy ribbon, role switcher, and voice controls */}
      <Navbar
        currentRole={currentRole}
        onSelectRole={(role) => {
          setCurrentRole(role);
          if (role === 'pupil') {
            setChildView('home');
          }
        }}
        activePupil={activePupil}
        pupils={pupils}
        onSelectPupil={(pupil) => {
          setActivePupil(pupil);
          speechService.setVoicePattern(pupil.voicePattern || 'nigerian');
        }}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        voicePattern={activePupil?.voicePattern || 'nigerian'}
        onToggleVoicePattern={handleUpdatePupilVoicePattern}
        onOpenPricing={() => setIsSubscriptionModalOpen(true)}
      />

      {/* Main View Area based on Role */}
      <main className="flex-1 pb-10">
        {/* VIEW 0: LANDING PAGE */}
        {currentRole === 'landing' && (
          <LandingPage
            onStartPupilDemo={() => {
              setCurrentRole('pupil');
              setChildView('home');
            }}
            onOpenParentLogin={() => handleOpenAuth('login')}
            onOpenParentRegister={() => handleOpenAuth('register')}
            onOpenAdminHub={() => setCurrentRole('admin')}
            onOpenPricing={() => setIsSubscriptionModalOpen(true)}
          />
        )}

        {/* VIEW 0.5: PARENT AUTH (LOGIN & REGISTRATION) */}
        {currentRole === 'parent_auth' && (
          <ParentAuth
            initialMode={authInitialMode}
            onSuccess={handleParentAuthSuccess}
            onBackToLanding={() => setCurrentRole('landing')}
          />
        )}

        {/* ROLE 1: PUPIL / CHILD INTERACTION MODE */}
        {currentRole === 'pupil' && activePupil && (
          <>
            {childView === 'home' && (
              <ChildHome
                pupil={activePupil}
                lessons={lessons}
                progress={progress}
                onStartLesson={handleStartLesson}
                onViewProgress={() => setChildView('progress_view')}
                onBrowseCurriculum={() => setChildView('curriculum_browser')}
                onUpdateTeacher={handleUpdatePupilTeacher}
              />
            )}

            {childView === 'lesson_player' && activeLesson && (
              <LessonPlayer
                lesson={activeLesson}
                pupil={activePupil}
                initialPhase={lessonInitialPhase}
                onExit={() => setChildView('home')}
                onLessonComplete={handleLessonComplete}
              />
            )}

            {childView === 'progress_view' && (
              <PupilProgressView
                pupil={activePupil}
                progress={progress}
                lessons={lessons}
                onBack={() => setChildView('home')}
                onRetakeLesson={(lesson) => handleStartLesson(lesson, 'full')}
              />
            )}

            {childView === 'curriculum_browser' && (
              <SubjectLessonBrowser
                pupil={activePupil}
                lessons={lessons}
                progress={progress}
                onStartLesson={handleStartLesson}
                onBackToHome={() => setChildView('home')}
              />
            )}
          </>
        )}

        {/* ROLE 2: PARENT DASHBOARD & DIAGNOSTICS */}
        {currentRole === 'parent' && activePupil && (
          <ParentDashboard
            pupils={pupils}
            selectedPupil={activePupil}
            onSelectPupil={(p) => setActivePupil(p)}
            onPupilAdded={handlePupilAdded}
            onUpdateVoicePattern={handleUpdatePupilVoicePattern}
            onUpdateTeacher={handleUpdatePupilTeacher}
            progress={progress}
            lessons={lessons}
            onOpenPricing={() => setIsSubscriptionModalOpen(true)}
          />
        )}

        {/* ROLE 3: ADMIN CURRICULUM & SYSTEM HUB */}
        {currentRole === 'admin' && (
          <AdminDashboard
            lessons={lessons}
            pupils={pupils}
            progress={progress}
            onLessonsUpdated={(updated) => setLessons(updated)}
          />
        )}
      </main>

      {/* Subscription / Paystack Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
        parentEmail={parentProfile?.email || 'parent@example.com'}
        parentName={parentProfile?.fullName || 'Mrs. Folashade Adeyemi'}
        pupilName={activePupil?.name || 'Daniel Adeyemi'}
        pupilClass={activePupil?.classLevel || 'Primary 1'}
        onSubscriptionSuccess={(plan) => {
          if (parentProfile) {
            setParentProfile({ ...parentProfile, subscriptionTier: 'family_term' });
          }
        }}
      />

      {/* Clean Minimalism Theme Footer */}
      <footer className="h-10 bg-[#EDF2F7] border-t border-[#E2E8F0] px-6 sm:px-10 flex items-center justify-between text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">
        <span>Nigerian Primary Curriculum Standards (NERDC)</span>
        <span className="hidden sm:inline">Teach for Mastery • Build for the Future</span>
      </footer>
    </div>
  );
}
