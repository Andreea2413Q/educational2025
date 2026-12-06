import { CheckCircle, XCircle, Clock, User } from 'lucide-react';

const QuizResults = ({
  currentQuiz,
  score,
  timeLeft,
  quizProgress,
  currentUser,
  onRetry,
  onHome
}) => {

  if (!currentQuiz || !currentQuiz.questions) {
    return null;
  }

  const percentage = Math.round((score / currentQuiz.questions.length) * 100);

  const getScoreMessage = (percentage) => {
    if (percentage >= 90) return { message: "Excelent! Performanță de top! 🏆", color: "text-emerald-300" };
    if (percentage >= 70) return { message: "Foarte bine! 👏", color: "text-[#22d3ee]" };
    if (percentage >= 50) return { message: "Bine, dar mai poți învăța! 👍", color: "text-[#EEA322]" };
    return { message: "Mai exersează! 📚", color: "text-[#FF7A5C]" };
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

  const scoreMsg = getScoreMessage(percentage);
  const barColor = percentage >= 70 ? 'bg-emerald-400' : percentage >= 50 ? 'bg-[#EEA322]' : 'bg-[#FF7A5C]';

  return (
    // Fundalul vine din componenta părinte (QuizApp)
    <div className="min-h-screen p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-[#17102e] border border-white/15 rounded-2xl shadow-2xl p-8 text-center">
          <div className="mb-6">
            <div className={`w-20 h-20 bg-gradient-to-r ${currentQuiz.color || 'from-purple-800 to-pink-200'} rounded-full mx-auto mb-4 flex items-center justify-center`}>
              {percentage >= 70 ? (
                <CheckCircle className="text-white" size={40} />
              ) : (
                <XCircle className="text-white" size={40} />
              )}
            </div>
            <h2 className="text-3xl font-bold text-[#EE22D3] mb-2" style={{ textShadow: '2px 2px 2px black' }}>
              {percentage >= 70 ? 'Felicitări! 🎉' : 'Rezultate'}
            </h2>
            <p className="text-xl text-white mb-1">{currentQuiz.title}</p>
            <p className="text-violet-200">{currentQuiz.description}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-6">
            <div className="text-6xl font-bold text-white mb-2">{score}</div>
            <div className="text-xl text-violet-200 mb-2">din {currentQuiz.questions.length} întrebări corecte</div>
            <div className="text-3xl font-bold text-[#22d3ee]">{percentage}%</div>


            <div className="mt-4">
              <div className="w-full bg-white/15 rounded-full h-3">
                <div
                  className={`${barColor} h-3 rounded-full transition-all duration-1000`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className={`text-xl font-semibold mb-6 ${scoreMsg.color}`}>
            {scoreMsg.message}
          </div>


          <div className="mb-6 p-4 bg-white/5 border border-white/10 rounded-lg">
            <div className="flex items-center justify-center space-x-2 text-violet-200">
              <Clock size={16} />
              <span className="text-sm">
                Completat pe: {formatDate(new Date().toISOString())}
              </span>
            </div>
            {currentUser && (
              <div className="flex items-center justify-center space-x-2 text-violet-200 mt-1">
                <User size={16} />
                <span className="text-sm">
                  Utilizator: {currentUser.displayName || currentUser.email}
                </span>
              </div>
            )}
            {!currentUser && (
              <div className="flex items-center justify-center space-x-2 text-[#EEA322] mt-1">
                <User size={16} />
                <span className="text-sm">
                  Utilizator: Anonim (Autentifică-te pentru sincronizare)
                </span>
              </div>
            )}


            <div className="flex items-center justify-center space-x-2 text-violet-200 mt-1">
              <Clock size={16} />
              <span className="text-sm">
                {(quizProgress && quizProgress[currentQuiz.id]?.timeExpired)
                  ? '❗⏰ ❗ Timpul s-a terminat'
                  : `⏱️ Timp folosit: ${Math.floor(((currentQuiz.timeLimit || 600) - timeLeft) / 60)}:${(((currentQuiz.timeLimit || 600) - timeLeft) % 60).toString().padStart(2, '0')}`
                }
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onRetry}
              className="px-6 py-3 bg-[#22d3ee] text-[#0f0a1f] rounded-lg hover:bg-[#EE22D3] hover:text-white transition-colors duration-200 font-bold"
            >
              🔄 Încearcă din nou
            </button>
            <button
              onClick={onHome}
              className="px-6 py-3 border-2 border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors duration-200 font-semibold"
            >
              🏠 Înapoi la quiz-uri
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;