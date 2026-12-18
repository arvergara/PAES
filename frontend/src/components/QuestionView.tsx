import { useState, useEffect } from 'react';
import { Flag } from 'lucide-react';
import { useThemeColors } from '../hooks/useThemeColors';
import type { Question } from '../types';
import { QuestionContent } from './QuestionContent';
import { ReportQuestionModal } from './ReportQuestionModal';
import { FlagQuestionButton } from './FlagQuestionButton';
import { QuestionIdBadge } from './QuestionIdBadge';

const SUPABASE_STORAGE_URL = 'https://bmsmmlymsjpydpealmcw.supabase.co/storage/v1/object/public/questions-images';

interface QuestionViewProps {
  question: Question;
  onAnswer: (answer: string) => void;
  showResult?: boolean;
  selectedAnswer?: string | null;
  currentAnswer?: string | null;
  showExplanation?: boolean;
}

export function QuestionView({ question, onAnswer, showResult = false, selectedAnswer, currentAnswer, showExplanation }: QuestionViewProps) {
  const [imageError, setImageError] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const colors = useThemeColors();
  
  const answer = currentAnswer ?? selectedAnswer ?? null;
  const shouldShowResult = showResult || showExplanation;
  
  useEffect(() => {
    setImageError(false);
  }, [question.id]);

  // Obtener opciones disponibles
  const allOptions = ['a', 'b', 'c', 'd', 'e'];
  const availableOptions = allOptions.filter(option => {
    const optionValue = question.options?.[option];
    return optionValue && optionValue.trim() !== '';
  });

  // Determinar si hay opciones con texto real
  const hasTextOptions = availableOptions.length > 0;
  
  // Las capturas v2/ salen del PDF oficial e incluyen las alternativas tal como
  // las imprimió el DEMRE. En esas preguntas el texto extraído de las opciones
  // suele venir desordenado (sobre todo en Matemática), así que solo se muestran
  // las letras para responder.
  const captureIncludesOptions = !!question.image_url?.startsWith('v2/');
  const captureOptions = allOptions.filter(option => option in (question.options || {}));

  // Botones circulares si la captura trae las alternativas, o si no hay texto y hay imagen
  const useCircleButtons = captureIncludesOptions || (!hasTextOptions && question.image_url);

  // Opciones a mostrar
  const optionsToShow = captureIncludesOptions
    ? (captureOptions.length >= 4 ? captureOptions : allOptions)
    : hasTextOptions
      ? availableOptions
      : allOptions;
  
  const getCircleButtonClass = (option: string) => {
    const baseClass = "w-16 h-16 rounded-full border-2 transition-all duration-200 flex items-center justify-center font-bold text-xl";
    
    if (!shouldShowResult) {
      if (answer === option) {
        return `${baseClass} ${colors.selected} text-white ring-4 ${colors.selectedRing} scale-110`;
      }
      return `${baseClass} border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 ${colors.hover} text-gray-700 dark:text-gray-200 cursor-pointer shadow-sm hover:shadow-md`;
    }
    
    if (option === question.correctAnswer.toLowerCase()) {
      return `${baseClass} border-green-500 bg-green-500 text-white`;
    }
    if (answer === option && option !== question.correctAnswer.toLowerCase()) {
      return `${baseClass} border-red-500 bg-red-500 text-white`;
    }
    return `${baseClass} border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed`;
  };

  const getOptionButtonClass = (option: string) => {
    const baseClass = "w-full p-4 rounded-xl border transition-all duration-200 text-left flex items-start gap-4";
    
    if (!shouldShowResult) {
      if (answer === option) {
        return `${baseClass} ${colors.optionBg} ring-2`;
      }
      return `${baseClass} border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 ${colors.hover} cursor-pointer shadow-sm hover:shadow-md`;
    }
    
    if (option === question.correctAnswer.toLowerCase()) {
      return `${baseClass} border-green-400 bg-green-50 dark:bg-green-900/30`;
    }
    if (answer === option && option !== question.correctAnswer.toLowerCase()) {
      return `${baseClass} border-red-400 bg-red-50 dark:bg-red-900/30`;
    }
    return `${baseClass} border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 opacity-60`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between gap-2 mb-2">
        <QuestionIdBadge questionId={question.id} refCode={question.ref_code} />
        <div className="flex items-center gap-4">
        <FlagQuestionButton
          question={question}
          userAnswer={answer}
          wasCorrect={shouldShowResult && answer ? answer === question.correctAnswer.toLowerCase() : null}
        />
        <button
          type="button"
          onClick={() => setReportOpen(true)}
          className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
          title="Reportar un problema con esta pregunta"
        >
          <Flag className="w-3.5 h-3.5" />
          Reportar problema
        </button>
        </div>
      </div>

      {/* Imagen de la pregunta.
          - Imágenes "rebuild/…" (Ciencias reprocesada) son SOLO la figura: se muestran
            dentro del enunciado, que nunca debe ocultarse.
          - El resto son capturas de la pregunta completa: se muestra solo la captura. */}
      {question.image_url?.startsWith('rebuild/') ? (
        <div className="mb-6 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <QuestionContent
            content={question.content}
            imagenUrl={imageError ? null : `${SUPABASE_STORAGE_URL}/${question.image_url}`}
          />
        </div>
      ) : (question.image_url || (question as any).imagen_url) && !imageError ? (
        <div className="mb-6 bg-white dark:bg-gray-700 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600 overflow-hidden p-3">
          <img
           src={question.image_url ? `${SUPABASE_STORAGE_URL}/${question.image_url}` : (question as any).imagen_url}
            alt={`Pregunta ${question.question_number}`}
            className="w-full h-auto rounded bg-white"
            onError={() => setImageError(true)}
          />
        </div>
      ) : (
        <div className="mb-6 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
         <QuestionContent content={question.content} imagenUrl={(question as any).imagen_url} />
        </div>
      )}

      {/* Opciones de respuesta */}
      {useCircleButtons ? (
        <div className="flex justify-center gap-4 flex-wrap">
          {optionsToShow.map((option) => (
            <button
              key={option}
              onClick={() => !shouldShowResult && onAnswer(option)}
              disabled={shouldShowResult}
              className={getCircleButtonClass(option)}
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {optionsToShow.map((option) => (
            <button
              key={option}
              onClick={() => !shouldShowResult && onAnswer(option)}
              disabled={shouldShowResult}
              className={getOptionButtonClass(option)}
            >
              <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                answer === option 
                  ? `${colors.badge} text-white`
                  : shouldShowResult && option === question.correctAnswer.toLowerCase()
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200'
              }`}>
                {option.toUpperCase()}
              </span>
              <span className="text-gray-800 dark:text-gray-200 flex-1">
                {question.options?.[option] || `Opción ${option.toUpperCase()}`}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Resultado */}
      {shouldShowResult && (
        <div className={`mt-6 p-4 rounded-xl text-center font-medium ${
          answer === question.correctAnswer.toLowerCase() 
            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' 
            : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
        }`}>
          {answer === question.correctAnswer.toLowerCase() 
            ? '¡Correcto! 🎉' 
            : `Incorrecto. La respuesta correcta es ${question.correctAnswer.toUpperCase()}`
          }
        </div>
      )}

      {/* Explicación removida - cada modo (TestMode, ReviewMode) maneja su propia explicación */}

      <ReportQuestionModal
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
        questionId={question.id}
        refCode={question.ref_code}
        userAnswer={answer}
      />
    </div>
  );
}
