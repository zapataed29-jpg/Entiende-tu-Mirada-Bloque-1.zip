import { useEffect, useState } from 'react';
import { InfoModal } from './components/ui/InfoModal';
import { AnalyzerIntroScreen } from './screens/AnalyzerIntroScreen';
import { AnalyzerStepsScreen } from './screens/AnalyzerStepsScreen';
import { AnalyzerSummaryScreen } from './screens/AnalyzerSummaryScreen';
import { HomeScreen } from './screens/HomeScreen';
import { IdentificationScreen } from './screens/IdentificationScreen';
import { PracticeHomeScreen } from './screens/PracticeHomeScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { SchemaDetailScreen } from './screens/SchemaDetailScreen';
import { SchemaLibraryScreen } from './screens/SchemaLibraryScreen';
import { ShareSchemaScreen } from './screens/ShareSchemaScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import {
  EyeCategoryKey,
  EyeProfile,
  PendingModuleInfo,
  ScreenId,
} from './types';
import {
  getStoredEyeProfile,
  getStoredUserName,
  setStoredEyeProfile,
  setStoredUserName,
} from './utils/storage';

export default function App() {
  const [userName, setUserName] = useState<string>(() => getStoredUserName());
  const [eyeProfile, setEyeProfile] = useState<EyeProfile>(() =>
    getStoredEyeProfile()
  );
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(() =>
    getStoredUserName() ? 'home' : 'welcome'
  );
  const [analyzerStepIndex, setAnalyzerStepIndex] = useState<number>(0);
  const [selectedLibraryAxis, setSelectedLibraryAxis] = useState<number>(1);
  const [pendingModule, setPendingModule] = useState<PendingModuleInfo | null>(
    null
  );

  const navigateTo = (screen: ScreenId) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    const titles: Record<ScreenId, string> = {
      welcome: 'Bienvenida — Entiende tu Mirada',
      identification: '¿Cómo te llamas? — Entiende tu Mirada',
      home: 'Inicio — Entiende tu Mirada',
      'analyzer-intro': 'Analizador Educativo de Ojos — Entiende tu Mirada',
      'analyzer-steps': 'Exploración de Ojos — Entiende tu Mirada',
      'analyzer-summary': 'Así has identificado tus ojos — Entiende tu Mirada',
      results: 'Tu guía de maquillaje comienza aquí — Entiende tu Mirada',
      library: 'Biblioteca de esquemas — Entiende tu Mirada',
      'schema-detail': 'Anatomía y zonas de referencia del ojo — Entiende tu Mirada',
      'share-schema': 'Compartir esquema — Entiende tu Mirada',
      'practice-home': 'Práctica interactiva — Entiende tu Mirada',
    };
    document.title = titles[currentScreen];
  }, [currentScreen]);

  const handleSaveUserName = (nextName: string) => {
    setStoredUserName(nextName);
    setUserName(nextName);
  };

  const handleUpdateCategory = (key: EyeCategoryKey, values: string[]) => {
    setEyeProfile((prev) => {
      const updated = { ...prev, [key]: values };
      setStoredEyeProfile(updated);
      return updated;
    });
  };

  const handleEditStep = (stepIndex: number) => {
    setAnalyzerStepIndex(Math.max(0, Math.min(4, stepIndex)));
    navigateTo('analyzer-steps');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {currentScreen === 'welcome' && (
        <WelcomeScreen onStart={() => navigateTo('identification')} />
      )}

      {currentScreen === 'identification' && (
        <IdentificationScreen
          initialName={userName}
          onBack={() => navigateTo('welcome')}
          onComplete={(cleanName) => {
            handleSaveUserName(cleanName);
            navigateTo('home');
          }}
        />
      )}

      {currentScreen === 'home' && (
        <HomeScreen
          userName={userName || 'Laura'}
          onUpdateName={handleSaveUserName}
          onNavigate={navigateTo}
          onPendingModule={setPendingModule}
        />
      )}

      {currentScreen === 'analyzer-intro' && (
        <AnalyzerIntroScreen
          onBack={() => navigateTo('home')}
          onStartSteps={() => {
            setAnalyzerStepIndex(0);
            navigateTo('analyzer-steps');
          }}
        />
      )}

      {currentScreen === 'analyzer-steps' && (
        <AnalyzerStepsScreen
          currentStepIndex={analyzerStepIndex}
          eyeProfile={eyeProfile}
          onChangeStepIndex={(idx) => {
            setAnalyzerStepIndex(idx);
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
          onUpdateCategory={handleUpdateCategory}
          onBackToIntro={() => navigateTo('analyzer-intro')}
          onFinishToSummary={() => navigateTo('analyzer-summary')}
        />
      )}

      {currentScreen === 'analyzer-summary' && (
        <AnalyzerSummaryScreen
          eyeProfile={eyeProfile}
          onBackToLastStep={() => {
            setAnalyzerStepIndex(4);
            navigateTo('analyzer-steps');
          }}
          onEditStep={handleEditStep}
          onViewResults={() => navigateTo('results')}
        />
      )}

      {currentScreen === 'results' && (
        <ResultsScreen
          eyeProfile={eyeProfile}
          onBackToSummary={() => navigateTo('analyzer-summary')}
          onEditStep={handleEditStep}
          onNavigate={navigateTo}
          onPendingModule={setPendingModule}
        />
      )}

      {currentScreen === 'library' && (
        <SchemaLibraryScreen
          eyeProfile={eyeProfile}
          onNavigate={navigateTo}
          onOpenAxisDetail={(axis) => {
            setSelectedLibraryAxis(axis);
            navigateTo('schema-detail');
          }}
          onPendingModule={setPendingModule}
        />
      )}

      {currentScreen === 'schema-detail' && (
        <SchemaDetailScreen
          selectedAxis={selectedLibraryAxis}
          onBackToLibrary={() => navigateTo('library')}
          onShare={() => navigateTo('share-schema')}
          onNavigate={navigateTo}
          onPendingModule={setPendingModule}
        />
      )}

      {currentScreen === 'share-schema' && (
        <ShareSchemaScreen onClose={() => navigateTo('schema-detail')} />
      )}

      {currentScreen === 'practice-home' && (
        <PracticeHomeScreen
          onNavigate={navigateTo}
          onPendingModule={setPendingModule}
        />
      )}

      {/* Aviso honesto para módulos pendientes de futuras transferencias */}
      <InfoModal
        isOpen={pendingModule !== null}
        eyebrow="Próxima entrega"
        title={pendingModule?.title || ''}
        onClose={() => setPendingModule(null)}
      >
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {pendingModule?.description}
        </p>
        <div className="flex justify-end pt-gutter-xs">
          <button
            type="button"
            onClick={() => setPendingModule(null)}
            className="min-h-[44px] px-gutter-lg py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-ciruela-oscuro transition-colors duration-state-change"
          >
            Entendido
          </button>
        </div>
      </InfoModal>
    </div>
  );
}
