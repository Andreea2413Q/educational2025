import { CheckCircle, XCircle, Calendar } from 'lucide-react';

const QuizCard = ({ quiz, quizProgress, onStartQuiz }) => {

  if (!quiz) {
    return null;
  }

  // Nivelurile: textul rămâne vizibil, deci dificultatea nu depinde doar de culoare
  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'ușor':
        return 'text-emerald-300 border-emerald-300/60';
      case 'intermediar':
      case 'mediu':
        return 'text-[#EEA322] border-[#EEA322]/60';
      case 'avansat':
      case 'greu':
        return 'text-[#FF7A5C] border-[#FF7A5C]/60';
      default:
        return 'text-violet-200 border-violet-200/60';
    }
  };

  const getProgressIcon = () => {
    if (!quizProgress) {
      return <XCircle className="text-gray-400" size={24} />;
    }

    const progress = quizProgress[quiz.id];

    if (!progress || !progress.completed) {
      return <XCircle className="text-gray-400" size={24} />;
    }

    if (progress.percentage >= 70) {
      return <CheckCircle className="text-green-500" size={24} />;
    } else {
      return <XCircle className="text-red-500" size={24} />;
    }
  };

  const getProgressBar = () => {
    if (!quizProgress) {
      return null;
    }

    const progress = quizProgress[quiz.id];

    if (!progress || !progress.completed) {
      return null;
    }

    const percentage = progress.percentage;
    const barColor = percentage >= 70 ? 'bg-emerald-400' : percentage >= 50 ? 'bg-[#EEA322]' : 'bg-[#FF7A5C]';

    return (
      <div className="mt-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-lg text-violet-200">Ultimul rezultat</span>
          <span className="text-lg font-semibold text-[#22d3ee]">{percentage}%</span>
        </div>
        <div className="w-full bg-white/15 rounded-full h-2">
          <div
            className={`${barColor} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    );
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleDateString('ro-RO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getQuizHistory = () => {
    if (!quizProgress) {
      return null;
    }

    const progress = quizProgress[quiz.id];
    if (!progress || !progress.completed) return null;

    return (
      <div className="mt-3 p-3 bg-white/10 rounded-lg">
        <div className="flex items-center justify-between text-xs text-violet-100">
          <div className="flex items-center space-x-1">
            <Calendar size={12} />
            <span>{formatDate(progress.timestamp)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>{progress.score}/{progress.totalQuestions} corecte</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className="bg-[#17102e] h-[500px] border border-white/15 hover:border-[#22d3ee] rounded-2xl shadow-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
      onClick={() => onStartQuiz(quiz)}
    >

      <div className={`bg-gradient-to-r ${quiz.color || 'from-purple-500 to-pink-500'} h-1/2 p-6 rounded-t-2xl text-center relative`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">{quiz.icon || '🌍'}</div>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-bold border bg-[#0f0a1f]/80 ${getDifficultyColor(quiz.difficulty)}`}>
            {quiz.difficulty || 'Mediu'}
          </span>
        </div>
        <h2 className="text-xl font-bold mb-2 text-white" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.6)' }}>{quiz.title}</h2>
        <p className="text-white text-lg" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.6)' }}>{quiz.description}</p>
      </div>


      <div className="p-6">
        <div className="flex items-center justify-between text-sm mb-4">
          <div className="flex items-center space-x-2">
            <span className="font-medium text-violet-200">📒 {quiz.category || 'General'}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium text-violet-200">⏱ {Math.round((quiz.timeLimit || 300) / 60)} min</span>
          </div>
        </div>

        {getProgressBar()}


        {getQuizHistory()}

        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-violet-200">
            <span className="font-medium text-white">{quiz.questions?.length || 0}</span> întrebări
          </div>
          <div className="bg-[#22d3ee] text-[#0f0a1f] px-4 py-2 rounded-lg font-bold hover:bg-[#EE22D3] hover:text-white transition-colors duration-300">
            {(quizProgress && quizProgress[quiz.id]?.completed) ? 'Repetă quizz-ul' : 'Începe Quiz-ul'} →
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCard;