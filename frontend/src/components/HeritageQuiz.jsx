import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';

function HeritageQuiz({ heritageData }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Generate quiz questions based on heritage data (stable per quiz run)
  const generateQuestions = () => {
    const questions = [];
    const rnd = () => Math.random() - 0.5;
    
    // Question 1: About the heritage site name
    if (heritageData?.name) {
      questions.push({
        question: `What is the name of this heritage site?`,
        options: [
          heritageData.name,
          'Pashupatinath Temple',
          'Swayambhunath Stupa',
          'Kathmandu Durbar Square'
        ].sort(rnd),
        correctAnswer: heritageData.name,
        type: 'name'
      });
    }

    // Question 2: About location
    if (heritageData?.district) {
      questions.push({
        question: `In which district is ${heritageData.name} located?`,
        options: [
          heritageData.district,
          'Kathmandu',
          'Lalitpur',
          'Bhaktapur'
        ].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4).sort(rnd),
        correctAnswer: heritageData.district,
        type: 'location'
      });
    }

    // Question 3: About province
    if (heritageData?.province_name) {
      questions.push({
        question: `${heritageData.name} is located in which province?`,
        options: [
          heritageData.province_name,
          'Koshi Province',
          'Bagmati Province',
          'Gandaki Province'
        ].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4).sort(rnd),
        correctAnswer: heritageData.province_name,
        type: 'province'
      });
    }

    // Questions about Timeline/Historical Events
    if (heritageData?.images && heritageData.images.length > 0) {
      const timelineImages = heritageData.images.filter(img => 
        img.timeline_info || img.phase || (img.date_start && img.date_end)
      );

      if (timelineImages.length > 1) {
        const sortedByDate = [...timelineImages].sort((a, b) => {
          const dateA = a.date_start || a.date_end || '9999';
          const dateB = b.date_start || b.date_end || '9999';
          return dateA.localeCompare(dateB);
        });

        if (sortedByDate[0]?.timeline_info) {
          const earliest = sortedByDate[0];
          const others = timelineImages.filter(img => img.id !== earliest.id).slice(0, 3);
          const allOptions = [earliest.timeline_info, ...others.map(img => img.timeline_info)].filter(Boolean).slice(0,4);
          
          if (allOptions.length >= 2) {
            questions.push({
              question: `Which historical event happened earliest in ${heritageData.name}'s history?`,
              options: allOptions.sort(rnd),
              correctAnswer: earliest.timeline_info,
              type: 'timeline-earliest'
            });
          }
        }
      }

      const phasedImages = timelineImages.filter(img => img.phase);
      if (phasedImages.length > 0) {
        const randomPhase = phasedImages[Math.floor(Math.random() * phasedImages.length)];
        const otherPhases = ['Foundation', 'Expansion', 'Renovation', 'Modern Era'];
        const options = [randomPhase.phase, ...otherPhases.filter(p => p !== randomPhase.phase)].slice(0, 4).sort(rnd);
        
        if (randomPhase.timeline_info) {
          questions.push({
            question: `What phase does "${randomPhase.timeline_info}" belong to?`,
            options,
            correctAnswer: randomPhase.phase,
            type: 'timeline-phase'
          });
        }
      }

      const datedImages = timelineImages.filter(img => img.date_start || img.date_end);
      if (datedImages.length > 0) {
        const randomDated = datedImages[Math.floor(Math.random() * datedImages.length)];
        if (randomDated.timeline_info && randomDated.date_start) {
          const correctYear = randomDated.date_start;
          const yearNum = parseInt(correctYear) || 0;
          const options = [
            correctYear,
            String(yearNum - 50),
            String(yearNum + 50),
            String(yearNum - 100)
          ].sort(rnd).slice(0,4);

          questions.push({
            question: `When did the event "${randomDated.timeline_info}" occur?`,
            options,
            correctAnswer: correctYear,
            type: 'timeline-date'
          });
        }
      }

      if (timelineImages.length > 1) {
        const randomEvent = timelineImages[Math.floor(Math.random() * timelineImages.length)];
        if (randomEvent.description && randomEvent.timeline_info) {
          const otherEvents = timelineImages
            .filter(img => img.id !== randomEvent.id && img.timeline_info)
            .slice(0, 3)
            .map(img => img.timeline_info);
          
          const options = [randomEvent.timeline_info, ...otherEvents].filter(Boolean).slice(0,4).sort(rnd);
          
          if (options.length >= 2) {
            questions.push({
              question: `Which historical event is described as: "${randomEvent.description.substring(0, 100)}${randomEvent.description.length > 100 ? '...' : ''}"?`,
              options,
              correctAnswer: randomEvent.timeline_info,
              type: 'timeline-description'
            });
          }
        }
      }
    }

    // Question 4: About current condition
    if (heritageData?.current_condition) {
      const conditionMap = {
        'E': 'Excellent',
        'G': 'Good',
        'F': 'Fair',
        'P': 'Poor'
      };
      const condition = conditionMap[heritageData.current_condition] || heritageData.current_condition;
      
      questions.push({
        question: `What is the current condition of ${heritageData.name}?`,
        options: ['Excellent', 'Good', 'Fair', 'Poor'].sort(rnd),
        correctAnswer: condition,
        type: 'condition'
      });
    }

    // Question 5: About category
    if (heritageData?.category?.name) {
      questions.push({
        question: `What type of heritage site is ${heritageData.name}?`,
        options: [
          heritageData.category.name,
          'Temple',
          'Palace',
          'Monument'
        ].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4).sort(rnd),
        correctAnswer: heritageData.category.name,
        type: 'category'
      });
    }

    // Shuffle and return max 5 questions
    return questions.sort(rnd).slice(0, 5);
  };

  // UseMemo to generate a stable set of questions per quiz run
  const [seed, setSeed] = useState(Math.random());
  const questions = useMemo(() => generateQuestions(), [heritageData, seed]);
  const totalQuestions = questions.length;

  const handleAnswerSelect = (answer, event) => {
    console.log('Answer selected:', answer);
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (showResult) {
      console.log('Result already shown, ignoring click');
      return; // Prevent changing answer after showing result
    }
    setSelectedAnswer(answer);
    console.log('Selected answer set to:', answer);
  };

  const handleNext = (event) => {
    console.log('handleNext called, selectedAnswer:', selectedAnswer);
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (selectedAnswer === null) {
      console.log('No answer selected, returning');
      return;
    }

    // Check if answer is correct
    const isCorrectAnswer = selectedAnswer === questions[currentQuestion].correctAnswer;
    console.log('Is correct?', isCorrectAnswer);
    
    if (isCorrectAnswer) {
      setScore((s) => s + 1);
    }

    setShowResult(true);

    // Move to next question after showing result
    setTimeout(() => {
      setShowResult(false);
      setSelectedAnswer(null);
      setCurrentQuestion((cq) => {
        if (cq < totalQuestions - 1) {
          return cq + 1;
        }
        // mark completed when reaching end
        setQuizCompleted(true);
        return cq;
      });
    }, 1500);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
    // change seed to regenerate questions
    setSeed(Math.random());
  };

  if (!heritageData || questions.length === 0) {
    return null;
  }

  if (quizCompleted) {
    const percentage = Math.round((score / totalQuestions) * 100);
    const passed = percentage >= 60;

    return (
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto">
        <div className="text-center">
          <div className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center ${passed ? 'bg-green-100' : 'bg-yellow-100'}`}>
            {passed ? (
              <svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-16 h-16 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
          
          <h2 className="text-3xl font-bold text-primary-base mb-4 font-heading">
            {passed ? '🎉 Congratulations!' : '✨ Good Effort!'}
          </h2>
          
          <p className="text-xl text-gray-700 mb-6 font-sans">
            You scored <span className="text-accent-gold font-bold text-3xl">{score}</span> out of <span className="font-bold">{totalQuestions}</span>
          </p>
          
          <div className="mb-6">
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${passed ? 'bg-green-500' : 'bg-yellow-500'}`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">{percentage}% Correct</p>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={handleRestart}
              className="px-8 py-3 bg-primary-base text-white rounded-full font-semibold hover:bg-accent-gold transition-colors shadow-lg font-sans"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const isCorrect = selectedAnswer === currentQ.correctAnswer;

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-600 font-sans">
            Question {currentQuestion + 1} of {totalQuestions}
          </span>
          <span className="text-sm font-semibold text-accent-gold font-sans">
            Score: {score}/{totalQuestions}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary-base to-accent-gold transition-all duration-500"
            style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-primary-base mb-6 font-heading">
          {currentQ.question}
        </h3>

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption = option === currentQ.correctAnswer;
            
            let optionClass = "w-full p-4 text-left rounded-xl border-2 transition-all duration-300 font-sans cursor-pointer";
            
            if (!showResult) {
              optionClass += isSelected 
                ? " border-accent-gold bg-accent-gold/10 shadow-lg" 
                : " border-gray-200 hover:border-primary-base hover:bg-gray-50";
            } else {
              if (isCorrectOption) {
                optionClass += " border-green-500 bg-green-50";
              } else if (isSelected && !isCorrect) {
                optionClass += " border-red-500 bg-red-50";
              } else {
                optionClass += " border-gray-200 opacity-50";
              }
            }

            return (
              <button
                key={index}
                onClick={(e) => handleAnswerSelect(option, e)}
                disabled={showResult}
                className={optionClass}
                type="button"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium">
                    {String.fromCharCode(65 + index)}. {option}
                  </span>
                  {showResult && isCorrectOption && (
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Message */}
      {showResult && (
        <div className={`mb-6 p-4 rounded-xl ${isCorrect ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'}`}>
          <p className={`text-center font-semibold text-lg font-sans ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {isCorrect ? '✓ Correct!' : `✗ Incorrect! The correct answer is: ${currentQ.correctAnswer}`}
          </p>
        </div>
      )}

      {/* Next Button */}
      {!showResult && (
        <button
          onClick={(e) => handleNext(e)}
          disabled={selectedAnswer === null}
          type="button"
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 font-sans ${
            selectedAnswer === null
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary-base to-accent-gold text-white hover:shadow-xl transform hover:-translate-y-1'
          }`}
        >
          {currentQuestion < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}
        </button>
      )}
    </div>
  );
}

HeritageQuiz.propTypes = {
  heritageData: PropTypes.object
};

export default HeritageQuiz;
