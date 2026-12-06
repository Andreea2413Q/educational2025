const QuizQuestion = ({
  quiz,
  currentQuestion,
  selectedAnswers,
  onSelectAnswer,
  onPrevQuestion,
  onNextQuestion,
  onFinishQuiz
}) => {

  if (!quiz || !quiz.questions || !quiz.questions[currentQuestion]) {
    return null;
  }

  const currentQ = quiz.questions[currentQuestion];
  const isLastQuestion = currentQuestion === quiz.questions.length - 1;
  const allAnswersProvided = selectedAnswers ? Object.keys(selectedAnswers).length === quiz.questions.length : false;

  return (
    <>

      <div className="bg-[#17102e] border border-white/15 rounded-2xl shadow-lg p-8 mb-6">
        <h2 className="text-xl font-semibold text-[#22d3ee] mb-6 leading-relaxed">
          {currentQ.question}
        </h2>

        <div className="space-y-3 w-full mx-auto">
          {currentQ.answers && currentQ.answers.map((answer, index) => {
            const isSelected = selectedAnswers && selectedAnswers[currentQuestion] === index;
            return (
              <button
                key={index}
                onClick={() => onSelectAnswer(index)}
                className={`w-full flex p-4 text-left rounded-xl border-2 transition-all duration-200 text-white ${
                  isSelected
                    ? 'border-[#22d3ee] bg-[#22d3ee]/20'
                    : 'border-white/20 bg-white/5 hover:border-[#22d3ee]/70 hover:bg-[#22d3ee]/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center ${
                    isSelected ? 'border-[#22d3ee]' : 'border-white/40'
                  }`}>
                    {isSelected && (
                      <div className="w-3 h-3 rounded-full bg-[#22d3ee]"></div>
                    )}
                  </div>
                  <span className="font-medium text-white">{answer}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>


      <div className="bg-[#17102e] border border-white/15 rounded-2xl shadow-lg p-6">
        <div className="flex justify-between items-center">
          <button
            onClick={onPrevQuestion}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              currentQuestion === 0
                ? 'bg-white/5 text-white/30 cursor-not-allowed'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ← Anterior
          </button>

          <div className="text-sm text-violet-200">
            {selectedAnswers ? Object.keys(selectedAnswers).length : 0} / {quiz.questions.length} răspunsuri
          </div>

          {isLastQuestion ? (
            <button
              onClick={onFinishQuiz}
              disabled={!allAnswersProvided}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                !allAnswersProvided
                  ? 'bg-white/5 text-white/30 cursor-not-allowed'
                  : 'bg-emerald-400 text-[#0f0a1f] hover:bg-emerald-300'
              }`}
            >
              🏁 Finalizează
            </button>
          ) : (
            <button
              onClick={onNextQuestion}
              disabled={!selectedAnswers || selectedAnswers[currentQuestion] === undefined}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                (!selectedAnswers || selectedAnswers[currentQuestion] === undefined)
                  ? 'bg-white/5 text-white/30 cursor-not-allowed'
                  : 'bg-[#22d3ee] text-[#0f0a1f] hover:bg-[#EE22D3] hover:text-white'
              }`}
            >
              Următorul →
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default QuizQuestion;