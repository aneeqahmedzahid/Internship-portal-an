import React, { useEffect, useState } from 'react';
import Alert from '../../components/ui/Alert.jsx';
import NoticeModal from '../../components/notice/NoticeModal.jsx';
import Phase1EligibilityBanner from '../../components/student/Phase1EligibilityBanner.jsx';
import StudentProfileCard from '../../components/student/StudentProfileCard.jsx';
import { apiRequest } from '../../utils/api.js';
import { gradeFromPct, gradeColor, gradePointsFromPct } from '../../utils/helpers.js';

function CountdownDisplay({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const end = new Date(targetDate);
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft('Time reached');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      let str = '';
      if (days > 0) str += `${days}d `;
      str += `${hours}h ${mins}m`;
      setTimeLeft(str);
    };

    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return <span className="text-xs font-black text-gray-800 tabular-nums">{timeLeft}</span>;
}

export default function StudentDashboard({ user, eligibility, isEligible, isPhase1, isPendingSetup, hardCriteriaMet, isProfileComplete: isProfileCompleteProp, activePhase }) {
  const [assignments, setAssignments] = useState([]);
  const [gradeInfo, setGradeInfo] = useState(null);

  const isProfileComplete = isProfileCompleteProp ?? !!(user.fatherName && user.section && user.dateOfBirth && user.profilePicture);
  const phaseOrder = activePhase?.order || 1;
  const isLocked = !hardCriteriaMet;

  useEffect(() => {
    if (phaseOrder >= 3) {
      fetchAssignments();
      fetchGrade();
    }
  }, [phaseOrder]);

  const fetchAssignments = async () => {
    try {
      const data = await apiRequest('/student/assignments');
      setAssignments(data || []);
    } catch (err) {
      // Error handled by apiRequest
    }
  };

  const fetchGrade = async () => {
    try {
      const data = await apiRequest('/student/my-grade');
      setGradeInfo(data);
    } catch (err) {
      // Error handled by apiRequest
    }
  };


  // ── Phase events for calendar ──
  const [allPhases, setAllPhases] = useState([]);
  useEffect(() => {
    const fetchPhases = () => {
      apiRequest('/phases').then(d => setAllPhases(d || [])).catch((err) => {
        // Error handled by apiRequest
      });
    };
    fetchPhases();
    const interval = setInterval(fetchPhases, 300000); // 5 mins
    return () => clearInterval(interval);
  }, []);

  // Build calendar events list (assignments + phase milestones)
  const buildCalendarEvents = (year, month) => {
    if (phaseOrder >= 4) return []; // Clear calendar events in Phase 4
    const events = [];
    // Assignment deadlines
    assignments.forEach(a => {
      const dl = new Date(a.deadline);
      if (dl.getFullYear() === year && dl.getMonth() === month) {
        events.push({ day: dl.getDate(), type: 'assignment', label: a.title, submitted: a.submissionStatus === 'Submitted' });
      }
    });
    // Phase start dates
    allPhases.forEach(p => {
      const dates = [{ d: p.startedAt, suffix: 'Start' }, { d: p.completedAt, suffix: 'End' }, { d: p.scheduledStartAt, suffix: 'Scheduled Start' }, { d: p.scheduledEndAt, suffix: 'Scheduled End' }];
      dates.forEach(({ d, suffix }) => {
        if (!d) return;
        const dt = new Date(d);
        if (dt.getFullYear() === year && dt.getMonth() === month) {
          events.push({ day: dt.getDate(), type: 'phase', label: `${p.label} · ${suffix}`, phaseStatus: p.status });
        }
      });
    });
    return events;
  };
  // ── Calendar render ──
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const renderCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const total = new Date(year, month + 1, 0).getDate();
    const start = new Date(year, month, 1).getDay();
    const events = buildCalendarEvents(year, month);
    const days = [];

    for (let i = 0; i < start; i++) {
      days.push(<div key={`e-${i}`} className="h-16 md:h-24 border-b border-r border-gray-50 bg-gray-50/20" />);
    }

    for (let d = 1; d <= total; d++) {
      const isToday = today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;
      const dayEvt = events.filter(e => e.day === d);

      days.push(
        <div key={d} className={`h-16 sm:h-20 md:h-24 p-1 md:p-2 border-b border-r border-gray-100 hover:bg-blue-50/20 transition-all ${isToday ? 'bg-blue-50/40' : 'bg-white'}`}>
          <span className={`text-[8px] sm:text-[10px] font-black inline-flex items-center justify-center ${isToday ? 'bg-primary text-white w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full' : 'text-gray-400'}`}>
            {d}
          </span>
          <div className="mt-0.5 flex flex-col gap-0.5">
            {dayEvt.slice(0, 3).map((e, i) => (
              <div key={i} title={e.label}
                className={`px-1 py-0.5 rounded text-[6px] sm:text-[8px] font-bold border truncate shadow-sm cursor-default ${e.type === 'phase'
                  ? e.phaseStatus === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                    : e.phaseStatus === 'completed' ? 'bg-blue-50 text-blue-500 border-blue-100'
                      : 'bg-indigo-50 text-indigo-500 border-indigo-100'
                  : e.submitted
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                    : 'bg-rose-50 text-rose-500 border-rose-100'
                  }`}>
                <i className={`fas sm:mr-0.5 ${e.type === 'phase' ? 'fa-flag' : e.submitted ? 'fa-check' : 'fa-clock'}`} />
                <span className="hidden sm:inline">{e.label}</span>
              </div>
            ))}
            {dayEvt.length > 3 && <div className="text-[6px] text-gray-400 font-bold">+{dayEvt.length - 3}</div>}
          </div>
        </div>
      );
    }
    return days;
  };

  // ── Phase 1 view ──
  const Phase1Dashboard = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 p-8 bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative z-10 flex-1">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase">Stage 1</span>
            <span className="text-sm font-bold text-primary">Pre-internship Verification</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight leading-none mb-3">Welcome to COMSATS University Abbottabad Internship Portal</h2>
          <p className="text-gray-500 font-medium max-w-xl">
            Complete your institutional registration to proceed with the academic internship cycle.
          </p>
        </div>

        {/* Phase 2 Countdown for Phase 1 view */}
        {(() => {
            const p2 = allPhases.find(p => p.order === 2);
            if (p2?.scheduledStartAt) {
                return (
                    <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-2xl shadow-inner min-w-[200px]">
                        <p className="text-[9px] font-black text-indigo-400 tracking-widest uppercase mb-2">Phase 2 Starts In</p>
                        <div className="flex items-center gap-3">
                            <CountdownDisplay targetDate={p2.scheduledStartAt} />
                            <i className="fas fa-calendar-check text-indigo-400" />
                        </div>
                    </div>
                );
            }
            if (activePhase?.scheduledEndAt) {
                return (
                    <div className="bg-amber-50 border border-amber-100 p-5 rounded-2xl shadow-inner min-w-[200px]">
                        <p className="text-[9px] font-black text-amber-500 tracking-widest uppercase mb-2">Registration Deadline</p>
                        <div className="flex items-center gap-3">
                            <CountdownDisplay targetDate={activePhase.scheduledEndAt} />
                            <i className="fas fa-clock text-amber-500 animate-pulse" />
                        </div>
                    </div>
                );
            }
            return null;
        })()}
      </div>

      <Phase1EligibilityBanner user={user} eligibility={eligibility} activePhase={activePhase} />

      {isPendingSetup && (
        <Alert type="warning" title="Finalize Academic Profile" className="mt-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="max-w-md">Meeting all requirements! Finalize your profile details to unlock the placement workflow.</p>
            <a href="/student/profile" className="flex-shrink-0">
              <button className="font-bold text-xs px-10 py-3 rounded-xl bg-gray-900 text-white hover:bg-black transition-all border-0 shadow-lg cursor-pointer uppercase tracking-widest">
                Complete Profile
              </button>
            </a>
          </div>
        </Alert>
      )}
    </div>
  );

  // ── Phase 2+ view ──
  const Phase2PlusDashboard = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      {/* Header / Welcome */}
      <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32"></div>
        <div className="relative z-10 flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center text-2xl shadow-lg shadow-primary/20">
                <i className="fas fa-rocket" />
            </div>
            <div>
                <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">Internship in Progress</h2>
                <p className="text-sm text-gray-500 font-medium">{activePhase?.label || 'Phase 3'}: Focused on execution and weekly reporting.</p>
            </div>
        </div>
        
        {activePhase?.scheduledEndAt && (
          <div className="relative z-10 bg-gray-50 px-6 py-4 rounded-2xl border border-gray-100 flex items-center gap-4">
              <div className="text-right">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Time Remaining</p>
                  <CountdownDisplay targetDate={activePhase.scheduledEndAt} />
              </div>
              <div className="w-10 h-10 rounded-xl bg-white text-primary flex items-center justify-center shadow-sm">
                  <i className="fas fa-hourglass-half" />
              </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Placement & Grade */}
        <div className="lg:col-span-1 space-y-6">
          {/* Placement Details */}
          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Official Placement</h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-2">Host Organization</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center">
                    <i className="fas fa-building" />
                  </div>
                  <p className="text-base font-black text-gray-800 leading-tight">{user.assignedCompany || 'University Assigned'}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 pt-4 border-t border-gray-50">
                <div>
                  <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mb-2">Site Supervisor (Mentor)</p>
                  <p className="text-sm font-black text-gray-800">{user.assignedCompanySupervisor || 'To be updated'}</p>
                  <p className="text-[10px] font-bold text-gray-400 mt-1">{user.assignedCompanySupervisorEmail || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-2">Faculty Supervisor</p>
                  <p className="text-sm font-black text-gray-800">{user.assignedFaculty?.name || 'Assigned by Dept'}</p>
                  <p className="text-[10px] font-bold text-gray-400 mt-1">{user.assignedFaculty?.email || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Grade Summary (if any) */}
          {gradeInfo && gradeInfo.assignmentsCount > 0 && (() => {
            const gc = gradeColor(gradeInfo.grade);
            return (
              <div className={`rounded-[2rem] border shadow-sm p-8 ${gc.border} ${gc.bg}`}>
                <p className={`text-[10px] font-black uppercase tracking-widest mb-4 ${gc.text} opacity-70`}>Current Progress</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`text-4xl font-black ${gc.text}`}>{gradeInfo.grade}</span>
                    <p className={`text-xs font-black mt-1 ${gc.text}`}>{gradeInfo.percentage}% Average</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Graded Weeks</p>
                    <p className="text-xl font-black text-gray-800">{gradeInfo.assignmentsCount}</p>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Right Column: Calendar & Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Calendar */}
          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-8 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-xs font-black text-gray-600 uppercase tracking-widest">Activity Calendar</h3>
              <div className="flex items-center gap-4">
                <span className="text-xs font-black text-gray-700">{currentMonth.toLocaleString('default', { month: 'short', year: 'numeric' })}</span>
                <div className="flex gap-1">
                  <button onClick={prevMonth} className="w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center text-[10px] hover:bg-gray-50 cursor-pointer"><i className="fas fa-chevron-left" /></button>
                  <button onClick={nextMonth} className="w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center text-[10px] hover:bg-gray-50 cursor-pointer"><i className="fas fa-chevron-right" /></button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-7 border-b border-gray-50 bg-gray-50/30">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d} className="py-2 text-center text-[9px] font-black text-gray-400">{d}</div>)}
            </div>
            <div className="grid grid-cols-7">
              {renderCalendar()}
            </div>
          </div>

          {/* Recent Tasks */}
          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-xs font-black text-gray-600 uppercase tracking-widest">Recent Assignments</h3>
              <a href="/student/assignments" className="text-[10px] font-black text-primary hover:underline">View All</a>
            </div>
            <div className="divide-y divide-gray-50">
              {assignments.length > 0 ? (
                assignments.slice(0, 5).map((a, i) => {
                  const dl = new Date(a.deadline);
                  const isOverdue = dl < today && a.submissionStatus !== 'Submitted';
                  const submitted = a.submissionStatus === 'Submitted';
                  return (
                    <div key={i} className="px-8 py-4 flex items-center justify-between hover:bg-gray-50/40 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm ${submitted ? 'bg-emerald-50 text-emerald-500' : isOverdue ? 'bg-rose-50 text-rose-500' : 'bg-blue-50 text-blue-500'}`}>
                          <i className={`fas ${submitted ? 'fa-check' : 'fa-clock'}`} />
                        </div>
                        <div>
                          <p className="text-sm font-black text-gray-800 leading-tight">{a.title}</p>
                          <p className="text-[10px] text-gray-400 font-bold mt-0.5">{a.courseTitle || 'Weekly Report'}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-black text-gray-700">{dl.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</p>
                        <p className={`text-[9px] font-black uppercase mt-0.5 ${submitted ? 'text-emerald-500' : isOverdue ? 'text-rose-500' : 'text-amber-500'}`}>
                          {submitted ? 'Submitted' : isOverdue ? 'Overdue' : 'Pending'}
                        </p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-12 text-center">
                  <i className="fas fa-tasks text-gray-100 text-4xl mb-4" />
                  <p className="text-sm text-gray-400 font-medium">No active assignments yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-2 px-4 md:px-0 space-y-8">
      <NoticeModal />
      {!isLocked && <StudentProfileCard user={user} />}
      {isPhase1 ? <Phase1Dashboard /> : <Phase2PlusDashboard />}
    </div>
  );
}
