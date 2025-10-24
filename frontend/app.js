const { useState } = React;

function App() {
  const [activeTab, setActiveTab] = useState('progress');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [activeTask, setActiveTask] = useState(null);
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="app">
      <Header activeTab={activeTab} />
      {activeTab === 'progress' && <ProgressPage />}
      {activeTab === 'exams' && <ExamsPage setShowBookingModal={setShowBookingModal} />}
      {activeTab === 'today' && <TodayPage setActiveTask={setActiveTask} />}
      {activeTab === 'services' && <ServicesPage setShowChat={setShowChat} />}
      {activeTab === 'profile' && <ProfilePage />}
      
      {showBookingModal && (
        <BookingModal
          onClose={() => setShowBookingModal(false)}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
        />
      )}

      {activeTask && (
        <TaskModal
          task={activeTask}
          onClose={() => setActiveTask(null)}
        />
      )}

      {showChat && (
        <ChatModal onClose={() => setShowChat(false)} />
      )}
      
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

function Header({ activeTab }) {
  const getTitle = () => {
    switch(activeTab) {
      case 'progress': return 'My Progress';
      case 'exams': return 'IELTS Mock Club';
      case 'today': return 'Today\'s Tasks';
      case 'services': return 'Services';
      case 'profile': return 'Profile';
      default: return 'Nuralone';
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="avatar">N</div>
        <div className="user-info">
          <h2>{getTitle()}</h2>
          <p>Nuralone English Learning Center</p>
        </div>
      </div>
      <button className="icon-btn">☰</button>
    </header>
  );
}

function ProgressPage() {
  return (
    <>
      <ProgressSection />
      <GroupPerformance />
      <AttendanceSection />
    </>
  );
}

function ExamsPage({ setShowBookingModal }) {
  return (
    <>
      <ExamsList />
      <div style={{ marginTop: '20px' }}>
        <button className="submit-btn" onClick={() => setShowBookingModal(true)}>
          Book Support Lesson
        </button>
      </div>
    </>
  );
}

function TodayPage({ setActiveTask }) {
  return (
    <>
      <DailyTasksList setActiveTask={setActiveTask} />
      <WorkbookSection setActiveTask={setActiveTask} />
    </>
  );
}

function ProgressSection() {
  return (
    <section className="progress-section">
      <div className="progress-header">
        <div className="score-info">
          <h1>Total Score: 2.59%</h1>
          <p className="status">Fail - &lt;45%</p>
        </div>
        <div className="points-badge">5443 Points</div>
      </div>
      <div className="progress-cards">
        <div className="progress-card">
          <h3>0.0%</h3>
          <p>Mock Exam</p>
        </div>
        <div className="progress-card">
          <h3>1.78%</h3>
          <p>Today</p>
        </div>
        <div className="progress-card">
          <h3>0.81%</h3>
          <p>Attendance</p>
        </div>
        <div className="progress-card">
          <h3>out of 10%</h3>
          <p>Homework</p>
        </div>
      </div>
    </section>
  );
}

function GroupPerformance() {
  const students = [
    { rank: 1, name: 'Stud...', total: 'Total', oct17: 'Oct 17', oct24: 'Oct 24', oct31: 'Oct 31', oct48: 'Oct 48' },
    { rank: 1, name: 'Ozo...', total: 48, oct17: '8%', oct24: '8%', oct31: '8%', oct48: '8%' },
    { rank: 2, name: 'Nafs...', total: 48, oct17: '8%', oct24: '8%', oct31: '8%', oct48: '8%' },
    { rank: 3, name: 'Ubay...', total: 48, oct17: '8%', oct24: '8%', oct31: '8%', oct48: '8%' },
    { rank: 4, name: 'Sard...', total: 6, oct17: '6%', oct24: '8%', oct31: '8%', oct48: '8%' }
  ];

  return (
    <section className="group-performance">
      <h3>Group Performance</h3>
      <table className="performance-table">
        <thead>
          <tr>
            <th></th>
            <th>Total</th>
            <th>Oct 17</th>
            <th>Oct 24</th>
            <th>Oct 31</th>
          </tr>
        </thead>
        <tbody>
          {students.slice(1).map((student, idx) => (
            <tr key={idx}>
              <td>
                <div className="student-name">
                  <span className="rank-badge">{student.rank}</span>
                  <span>{student.name}</span>
                </div>
              </td>
              <td>{student.total}</td>
              <td><span className="check-icon">✓</span></td>
              <td><span className="check-icon">✓</span></td>
              <td><span className="check-icon">✓</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function AttendanceSection() {
  return (
    <section className="group-performance">
      <h3>Attendance - out of 10%</h3>
      <div className="progress-card" style={{ marginTop: '12px' }}>
        <h3>0.81%</h3>
        <p>Attendance</p>
      </div>
    </section>
  );
}

function ExamsList() {
  return (
    <section>
      <div className="section-header">
        <h3>Upcoming</h3>
        <button className="link-btn">History</button>
      </div>
      <div style={{ 
        background: 'rgba(255,255,255,0.03)', 
        borderRadius: '16px', 
        padding: '40px 20px', 
        textAlign: 'center',
        marginTop: '12px'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>📝</div>
        <h3>No upcoming exams yet</h3>
        <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '8px' }}>
          You don't have any upcoming exams yet, they will appear here soon
        </p>
      </div>
      <div style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '12px' }}>Exam Advice</h3>
        <div className="tasks-grid">
          <div className="task-card">
            <div className="task-icon orange">📋</div>
            <div className="task-info">
              <h4>Practice sentence structures</h4>
              <p>Use a mix of simple, compound, and complex sentences to improve clarity</p>
            </div>
          </div>
          <div className="task-card">
            <div className="task-icon blue">✍️</div>
            <div className="task-info">
              <h4>Avoid common grammar mistakes</h4>
              <p>Focus on subject-verb agreement, proper tense usage, and correct article use</p>
            </div>
          </div>
          <div className="task-card">
            <div className="task-icon green">🔗</div>
            <div className="task-info">
              <h4>Use linking words</h4>
              <p>Words like however, therefore, in addition help improve flow and coherence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DailyTasksList({ setActiveTask }) {
  const tasks = [
    { 
      name: 'Daily Tasks', 
      subtitle: 'Done 0 of 3 parts', 
      progress: '0%', 
      icon: '📅', 
      color: 'blue',
      type: 'daily'
    },
    { 
      name: 'Homework', 
      subtitle: 'Done 0 of 3 parts', 
      progress: '0%', 
      icon: '📚', 
      color: 'orange',
      type: 'homework'
    }
  ];

  return (
    <section>
      <div className="section-header">
        <h3>Daily Tasks</h3>
      </div>
      <div className="tasks-grid">
        {tasks.map((task, idx) => (
          <div key={idx} className="task-card" onClick={() => setActiveTask(task)} style={{ cursor: 'pointer' }}>
            <div className={`task-icon ${task.color}`}>{task.icon}</div>
            <div className="task-info">
              <h4>{task.name}</h4>
              <p>{task.subtitle}</p>
            </div>
            <div className="task-progress">
              <span className="percentage">{task.progress}</span>
              <span className="label">out of 10%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function WorkbookSection({ setActiveTask }) {
  const tasks = [
    { name: 'Listening Tasks', subtitle: 'Listening Phonking', progress: '0%', icon: '🎧', color: 'blue', type: 'listening' },
    { name: 'Reading Tasks', subtitle: 'Hero Reader', progress: '0%', icon: '📖', color: 'orange', type: 'reading' },
    { name: 'Grammar Tasks', subtitle: 'Chief Learner', progress: '0%', icon: '📝', color: 'green', type: 'grammar' },
    { name: 'Words Learnt', subtitle: 'Words Learnt Millennium', progress: '0%', icon: '📚', color: 'purple', type: 'vocabulary' },
    { name: 'Workbook', subtitle: 'Done 0 of 3 parts', progress: '0%', icon: '📓', color: 'orange', type: 'workbook' },
    { name: 'Writing', subtitle: 'Writing tasks', progress: '0%', icon: '✍️', color: 'blue', type: 'writing' },
    { name: 'Speaking', subtitle: 'Speaking practice', progress: '0%', icon: '🗣️', color: 'green', type: 'speaking' },
    { name: 'Video Tasks', subtitle: 'Video Viewers Island', progress: '0%', icon: '🎥', color: 'purple', type: 'video' }
  ];

  return (
    <section style={{ marginTop: '24px' }}>
      <div className="section-header">
        <h3>Workbook</h3>
      </div>
      <div className="tasks-grid">
        {tasks.map((task, idx) => (
          <div key={idx} className="task-card" onClick={() => setActiveTask(task)} style={{ cursor: 'pointer' }}>
            <div className={`task-icon ${task.color}`}>{task.icon}</div>
            <div className="task-info">
              <h4>{task.name}</h4>
              <p>{task.subtitle}</p>
            </div>
            <div className="task-progress">
              <span className="percentage">{task.progress}</span>
              <span className="label">out of 10%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    { name: 'IELTS Exam', icon: '📋', color: 'blue' },
    { name: 'Cambridge', icon: '🎓', color: 'orange' },
    { name: 'Xiaomi', icon: '📱', color: 'gray' },
    { name: 'IELTS EX', icon: '📊', color: 'cyan' },
    { name: 'IDP IELTS', icon: '🌐', color: 'blue' },
    { name: 'Popular Products', icon: '⭐', color: 'orange' }
  ];

  return (
    <section>
      <div className="section-header">
        <h3>Services</h3>
        <button className="link-btn">Show all</button>
      </div>
      <div className="services-grid">
        {services.map((service, idx) => (
          <div key={idx} className="service-card">
            <div className={`service-icon ${service.color}`}>{service.icon}</div>
            <h4>{service.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProfilePage() {
  return (
    <div className="profile-section">
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div className="avatar" style={{ width: '80px', height: '80px', margin: '0 auto 12px', fontSize: '32px' }}>N</div>
        <h2>Sardor Xushvaqtov</h2>
        <p style={{ color: '#94a3b8', fontSize: '14px' }}>IDP 252519</p>
      </div>
      
      <h3 style={{ marginBottom: '16px' }}>Achievements</h3>
      <div className="profile-item">
        <div className="profile-item-icon">🏆</div>
        <div className="profile-item-info">
          <h4>Grammar Tasks</h4>
          <p>Chief Learner</p>
        </div>
      </div>
      <div className="profile-item">
        <div className="profile-item-icon">�</div>
        <div className="profile-item-info">
          <h4>Reading Tasks</h4>
          <p>Hero Reader</p>
        </div>
      </div>
      <div className="profile-item">
        <div className="profile-item-icon">🎧</div>
        <div className="profile-item-info">
          <h4>Listening Tasks</h4>
          <p>Listening Phonking</p>
        </div>
      </div>
      <div className="profile-item">
        <div className="profile-item-icon">📚</div>
        <div className="profile-item-info">
          <h4>Words Learnt</h4>
          <p>Millennium</p>
        </div>
      </div>
      
      <h3 style={{ marginTop: '24px', marginBottom: '16px' }}>Locations</h3>
      <div className="profile-item">
        <div className="profile-item-icon">📍</div>
        <div className="profile-item-info">
          <h4>My Certificates</h4>
          <p>Suggestions</p>
        </div>
      </div>
      <div className="profile-item">
        <div className="profile-item-icon">🌐</div>
        <div className="profile-item-info">
          <h4>Locations</h4>
          <p>Find nearest center</p>
        </div>
      </div>
    </div>
  );
}

function ServicesPage({ setShowChat }) {
  const allServices = [
    { name: 'IELTS Exam', icon: '📋', color: 'blue', desc: 'Book your IELTS exam', type: 'exam' },
    { name: 'Cambridge', icon: '🎓', color: 'orange', desc: 'Cambridge exams', type: 'exam' },
    { name: 'Xiaomi', icon: '📱', color: 'gray', desc: 'Popular products', type: 'product' },
    { name: 'IELTS EX', icon: '📊', color: 'cyan', desc: 'IELTS EX exams', type: 'exam' },
    { name: 'IDP IELTS', icon: '🌐', color: 'blue', desc: 'IDP University', type: 'exam' },
    { name: 'Popular Products', icon: '⭐', color: 'orange', desc: 'Popular items', type: 'product' },
    { name: 'Cambridge Trainik', icon: '📚', color: 'green', desc: 'Training materials', type: 'training' },
    { name: 'AI Assistant', icon: '🤖', color: 'purple', desc: 'AI learning helper', type: 'chat' },
    { name: 'AI Friend', icon: '💬', color: 'cyan', desc: 'Super AI Books', type: 'chat' }
  ];

  const handleServiceClick = (service) => {
    if (service.type === 'chat') {
      setShowChat(true);
    } else {
      alert(`Opening ${service.name}...`);
    }
  };

  return (
    <div>
      <div className="section-header">
        <h3>All Services</h3>
      </div>
      <div className="services-grid">
        {allServices.map((service, idx) => (
          <div key={idx} className="service-card" onClick={() => handleServiceClick(service)} style={{ cursor: 'pointer' }}>
            <div className={`service-icon ${service.color}`}>{service.icon}</div>
            <h4>{service.name}</h4>
            <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>{service.desc}</p>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '24px' }}>
        <h3 style={{ marginBottom: '12px' }}>Coming soon...</h3>
        <div className="task-card">
          <div className="task-icon blue">🎯</div>
          <div className="task-info">
            <h4>Coming soon...</h4>
            <p>More services will be available soon</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingModal({ onClose, selectedDate, setSelectedDate, selectedTime, setSelectedTime }) {
  const [currentMonth, setCurrentMonth] = useState(9);
  const [currentYear, setCurrentYear] = useState(2025);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const timeSlots = ['14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  const handleSubmit = () => {
    if (selectedDate && selectedTime) {
      alert(`Booking confirmed for ${selectedDate} at ${selectedTime}`);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Support Booking</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="booking-form">
          <div className="form-group">
            <label>Support Teacher</label>
            <div className="form-input">Matkurbanov Azizbek Mansur...</div>
          </div>

          <div className="form-group">
            <label>Group</label>
            <div className="form-input">Group 16564</div>
          </div>

          <div className="form-group">
            <label>Select Date</label>
            <div className="calendar">
              <div className="calendar-header">
                <h3>{new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
                <div className="calendar-nav">
                  <button onClick={() => setCurrentMonth(m => m - 1)}>‹</button>
                  <button onClick={() => setCurrentMonth(m => m + 1)}>›</button>
                </div>
              </div>
              <div className="calendar-grid">
                {weekDays.map((day, idx) => (
                  <div key={idx} className="calendar-day header">{day}</div>
                ))}
                {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                  <div key={`empty-${idx}`} className="calendar-day disabled"></div>
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const day = idx + 1;
                  const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const isHighlighted = [25, 26, 27, 28, 29, 30].includes(day);
                  return (
                    <div
                      key={day}
                      className={`calendar-day ${isHighlighted ? 'available' : ''} ${selectedDate === dateStr ? 'selected' : ''} ${[25, 28].includes(day) ? 'has-event' : ''}`}
                      onClick={() => isHighlighted && setSelectedDate(dateStr)}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {selectedDate && (
            <div className="form-group">
              <label>Select Time</label>
              <div className="time-slots">
                {timeSlots.map((time) => (
                  <div
                    key={time}
                    className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            className="submit-btn"
            disabled={!selectedDate || !selectedTime}
            onClick={handleSubmit}
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}

function TaskModal({ task, onClose }) {
  const getTaskExercises = () => {
    switch(task.type) {
      case 'grammar':
        return [
          { id: 1, question: 'Complete: She ___ to school every day.', options: ['go', 'goes', 'going', 'gone'], answer: 1 },
          { id: 2, question: 'Choose correct: I ___ English for 5 years.', options: ['learn', 'learning', 'have learned', 'learned'], answer: 2 },
          { id: 3, question: 'Fill in: They ___ a movie yesterday.', options: ['watch', 'watched', 'watching', 'watches'], answer: 1 }
        ];
      case 'reading':
        return [
          { id: 1, text: 'The cat sat on the mat.', question: 'Where did the cat sit?', options: ['On the chair', 'On the mat', 'On the floor', 'On the bed'], answer: 1 },
          { id: 2, text: 'She loves reading books.', question: 'What does she love?', options: ['Writing', 'Reading', 'Singing', 'Dancing'], answer: 1 }
        ];
      case 'listening':
        return [
          { id: 1, audio: '🔊', question: 'Listen and answer: What time is it?', options: ['9:00', '10:00', '11:00', '12:00'], answer: 1 },
          { id: 2, audio: '🔊', question: 'What is the weather like?', options: ['Sunny', 'Rainy', 'Cloudy', 'Snowy'], answer: 0 }
        ];
      case 'vocabulary':
        return [
          { id: 1, word: 'Beautiful', question: 'Choose synonym:', options: ['Ugly', 'Pretty', 'Bad', 'Sad'], answer: 1 },
          { id: 2, word: 'Happy', question: 'Choose antonym:', options: ['Glad', 'Joyful', 'Sad', 'Cheerful'], answer: 2 }
        ];
      case 'homework':
        return [
          { id: 1, task: 'Write an essay', description: 'Write about your favorite holiday (100 words)' },
          { id: 2, task: 'Complete exercises', description: 'Page 45, exercises 1-5' },
          { id: 3, task: 'Learn vocabulary', description: 'Unit 3, words 1-20' }
        ];
      default:
        return [
          { id: 1, task: task.name, description: 'Complete the assigned tasks' }
        ];
    }
  };

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const exercises = getTaskExercises();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{task.name}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div style={{ marginTop: '20px' }}>
          {task.type === 'homework' ? (
            <div className="tasks-grid">
              {exercises.map((ex) => (
                <div key={ex.id} className="task-card">
                  <div className="task-icon orange">{ex.id}</div>
                  <div className="task-info">
                    <h4>{ex.task}</h4>
                    <p>{ex.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div style={{ marginBottom: '16px', color: '#94a3b8' }}>
                Question {currentQuestion + 1} of {exercises.length}
              </div>
              
              {exercises[currentQuestion] && (
                <div>
                  <h3 style={{ marginBottom: '16px' }}>{exercises[currentQuestion].question || exercises[currentQuestion].text}</h3>
                  
                  {exercises[currentQuestion].options && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {exercises[currentQuestion].options.map((option, idx) => (
                        <div
                          key={idx}
                          className={`time-slot ${selectedAnswer === idx ? 'selected' : ''}`}
                          onClick={() => setSelectedAnswer(idx)}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                    {currentQuestion > 0 && (
                      <button className="submit-btn" onClick={() => setCurrentQuestion(currentQuestion - 1)}>
                        Previous
                      </button>
                    )}
                    {currentQuestion < exercises.length - 1 ? (
                      <button className="submit-btn" onClick={() => { setCurrentQuestion(currentQuestion + 1); setSelectedAnswer(null); }}>
                        Next
                      </button>
                    ) : (
                      <button className="submit-btn" onClick={() => { alert('Task completed!'); onClose(); }}>
                        Finish
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ChatModal({ onClose }) {
  const [messages, setMessages] = useState([
    { text: 'Hello! I am your AI learning assistant. How can I help you today?', sender: 'ai' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages([...messages, { text: input, sender: 'user' }]);
    setInput('');
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: 'I can help you with grammar, vocabulary, reading, and writing practice. What would you like to work on?', 
        sender: 'ai' 
      }]);
    }, 1000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ height: '80vh', display: 'flex', flexDirection: 'column' }}>
        <div className="modal-header">
          <h2>AI Friend Chat</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ 
              marginBottom: '12px', 
              display: 'flex', 
              justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' 
            }}>
              <div style={{ 
                background: msg.sender === 'user' ? '#1fb6ff' : 'rgba(255,255,255,0.1)', 
                padding: '12px 16px', 
                borderRadius: '16px', 
                maxWidth: '70%' 
              }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="submit-btn" onClick={handleSend} style={{ width: 'auto', padding: '0 24px' }}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

function BottomNav({ activeTab, setActiveTab }) {
  return (
    <nav className="bottom-nav">
      <div className="nav-container">
        <a className={`nav-item ${activeTab === 'progress' ? 'active' : ''}`} onClick={() => setActiveTab('progress')}>
          <span>📊</span>
          <div>Progress</div>
        </a>
        <a className={`nav-item ${activeTab === 'exams' ? 'active' : ''}`} onClick={() => setActiveTab('exams')}>
          <span>�</span>
          <div>Exams</div>
        </a>
        <a className={`nav-item ${activeTab === 'today' ? 'active' : ''}`} onClick={() => setActiveTab('today')}>
          <span>📅</span>
          <div>Today</div>
        </a>
        <a className={`nav-item ${activeTab === 'services' ? 'active' : ''}`} onClick={() => setActiveTab('services')}>
          <span>�️</span>
          <div>Services</div>
        </a>
        <a className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
          <span>👤</span>
          <div>Profile</div>
        </a>
      </div>
    </nav>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);