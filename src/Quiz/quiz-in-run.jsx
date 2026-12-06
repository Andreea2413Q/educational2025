import { Clock } from 'lucide-react';

const QuizHeader = ({ currentQuiz, currentQuestion, timeLeft, onClose }) => {

  if (!currentQuiz || !currentQuiz.questions) {
    return null;
  }

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Culori deschise, lizibile pe fundal închis
  const getTimerColor = (timeLeft, totalTime) => {
    const percentage = (timeLeft / totalTime) * 100;
    if (percentage > 50) return 'text-emerald-300';
    if (percentage > 25) return 'text-[#EEA322]';
    return 'text-[#FF7A5C]';
  };

  const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;

  return (
    <div className="bg-[#17102e] border border-white/15 rounded-2xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 bg-gradient-to-r ${currentQuiz.color || 'from-purple-500 to-pink-500'} rounded-full flex items-center justify-center`}>
            <span className="text-xl">{currentQuiz.icon || '❗'}</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{currentQuiz.title}</h1>
            <p className="text-violet-200">Întrebarea {currentQuestion + 1} din {currentQuiz.questions.length}</p>
          </div>
        </div>


        <div className="flex items-center space-x-4">

          <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/10">
            <Clock size={20} className={getTimerColor(timeLeft, currentQuiz.timeLimit || 600)} />
            <span className={`font-bold text-lg ${getTimerColor(timeLeft, currentQuiz.timeLimit || 600)}`}>
              {formatTime(timeLeft)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-white/60 hover:text-white text-2xl"
            title="Înapoi la quizz-uri"
          >
            ✕
          </button>
        </div>
      </div>


      <div className="w-full bg-white/15 rounded-full h-3 mb-2">
        <div
          className={`bg-gradient-to-r ${currentQuiz.color || 'from-purple-500 to-pink-500'} h-3 rounded-full transition-all duration-300`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>


      <div className="w-full bg-white/15 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-1000 ${
            timeLeft <= 60 ? 'bg-[#FF7A5C]' : timeLeft <= 300 ? 'bg-[#EEA322]' : 'bg-emerald-400'
          }`}
          style={{ width: `${(timeLeft / (currentQuiz.timeLimit || 600)) * 100}%` }}
        ></div>
      </div>


      {timeLeft <= 60 && timeLeft > 0 && (
        <div className="mt-3 p-2 bg-[#EE3D22]/15 border border-[#FF7A5C]/60 rounded-lg">
          <p className="text-orange-200 text-sm font-medium text-center">
            ⏳ Timpul se apropie de sfârșit! Mai ai {timeLeft} secunde!
          </p>
        </div>
      )}
    </div>
  );
};

export default QuizHeader;