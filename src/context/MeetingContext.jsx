import React, { createContext, useState, useContext, useEffect } from 'react';

const MeetingContext = createContext();

const initialMeetings = [
  {
    id: 'meet-1',
    name: 'Q3 Product Strategy Alignment',
    uploadDate: '2026-06-19',
    status: 'Processed',
    duration: '42:15',
    description: 'Quarterly review of product roadmap, resource allocations, and feature priorities for the upcoming quarters.',
    transcript: [
      { speaker: 'Sarah (Product)', timestamp: '00:02', text: 'Thanks everyone for joining. Let\'s kick off the Q3 planning. We have three main items on the agenda today.' },
      { speaker: 'Sarah (Product)', timestamp: '01:15', text: 'First is aligning on our enterprise security features. Secondly, resource scheduling for the Kafka migration. And lastly, refining the UI layout for our summarization panel.' },
      { speaker: 'David (Engineering)', timestamp: '02:40', text: 'On the migration front, Kafka clusters are currently 80% provisioned in staging. We are targeting production migration by early next month.' },
      { speaker: 'Elena (Design)', timestamp: '04:10', text: 'I completed the high-fidelity mockups for the AI dashboard. They feature dark theme and glassmorphism elements, which are ready for review.' },
      { speaker: 'Sarah (Product)', timestamp: '05:35', text: 'Excellent Elena. Let\'s make sure we gather feedback from the enterprise clients by Friday. Alex, where do we stand on the API Gateway rate limit issue?' },
      { speaker: 'Alex (DevOps)', timestamp: '06:12', text: 'We observed some degradation on Kafka ingestion spikes. I suggest we increase the API gateway request buffer size to prevent timeout errors.' },
      { speaker: 'David (Engineering)', timestamp: '08:50', text: 'I agree. Let\'s schedule a spikes stress test on staging by next Tuesday so we can review the results.' },
      { speaker: 'Sarah (Product)', timestamp: '10:20', text: 'Sounds like a solid plan. Let\'s assign David to lead the Kafka deployment, and Elena will finalize the design specifications.' }
    ],
    summary: 'The team aligned on Q3 roadmap goals, specifically focusing on enterprise security features, Kafka migration schedules, and AI summarization UX. High-fidelity layouts are ready for user review. API Gateway degradation during Kafka spikes was addressed with a plan to increase request buffer limits and perform load testing.',
    keyPoints: [
      'Kafka migration is 80% complete in staging; aiming for production deployment next month.',
      'UI mockups for the dashboard are finalized with a modern dark/glassmorphic theme.',
      'Observed minor API Gateway degradation during high-concurrency Kafka testing.'
    ],
    decisions: [
      'Approved design specs for the dashboard layout.',
      'Decided to increase the API Gateway request buffer size from 50MB to 150MB.'
    ],
    actionItems: [
      { id: 'task-1', task: 'Deploy Kafka migration script to production environment', assignee: 'David L.', priority: 'High', deadline: '2026-07-05', status: 'In Progress' },
      { id: 'task-2', task: 'Finalize Figma design tokens and handoff assets', assignee: 'Elena R.', priority: 'Medium', deadline: '2026-06-25', status: 'Completed' },
      { id: 'task-3', task: 'Increase API Gateway request buffer sizes', assignee: 'Alex M.', priority: 'High', deadline: '2026-06-24', status: 'Pending' }
    ]
  },
  {
    id: 'meet-2',
    name: 'Weekly Ingestion Architecture Sync',
    uploadDate: '2026-06-18',
    status: 'Processed',
    duration: '28:40',
    description: 'Weekly review of ingestion performance, system bottlenecks, and transcription accuracy levels.',
    transcript: [
      { speaker: 'Alex (DevOps)', timestamp: '00:05', text: 'Hello team. Our core focus today is system scaling and transcription accuracy trends.' },
      { speaker: 'David (Engineering)', timestamp: '01:30', text: 'The transcription service model was updated to Whisper-v3 yesterday. Word error rate dropped from 7.5% to 3.2% based on our initial validation dataset.' },
      { speaker: 'Sarah (Product)', timestamp: '03:10', text: 'Wow, that is a massive improvement! Are we noticing any latency increases?' },
      { speaker: 'David (Engineering)', timestamp: '03:50', text: 'Slightly. Median processing time per minute of audio went up from 4 seconds to 5.2 seconds, which is well within our SLAs.' },
      { speaker: 'Alex (DevOps)', timestamp: '05:00', text: 'Ingestion pipeline from Zoom API has been fully optimized. We resolved the socket leak issues that occurred last Friday.' }
    ],
    summary: 'Discussion centered on upgrading the transcription service models to Whisper-v3. Word error rate saw a notable reduction to 3.2%, with a minor but acceptable increase in processing latency. Zoom API integration socket leak issues have been successfully resolved.',
    keyPoints: [
      'Whisper-v3 model integration is live, cutting Word Error Rate (WER) by more than half.',
      'Socket leak issue in Zoom ingestion webhook has been patched.',
      'System latency remains within target SLAs (avg 5.2s per audio-minute).'
    ],
    decisions: [
      'Officially deprecated the older transcription model in staging.',
      'Approved final release of patched Zoom webhooks.'
    ],
    actionItems: [
      { id: 'task-4', task: 'Verify Whisper-v3 transcription accuracy on long audio files', assignee: 'David L.', priority: 'Medium', deadline: '2026-06-28', status: 'Completed' },
      { id: 'task-5', task: 'Create stress-test scenario for Zoom ingestion webhooks', assignee: 'Alex M.', priority: 'Low', deadline: '2026-07-02', status: 'Pending' }
    ]
  },
  {
    id: 'meet-3',
    name: 'Design Feedback & UI Polish Session',
    uploadDate: '2026-06-15',
    status: 'Processed',
    duration: '55:10',
    description: 'Deep dive into visual feedback, dark mode palette corrections, responsive scaling, and typography issues.',
    transcript: [
      { speaker: 'Elena (Design)', timestamp: '00:10', text: 'Let\'s review the dashboard components. The dark color scheme uses Slate-900 as background and Slate-800 for cards.' },
      { speaker: 'Sarah (Product)', timestamp: '01:45', text: 'I love the color contrast. Can we ensure the text color on primary buttons is fully readable?' },
      { speaker: 'Elena (Design)', timestamp: '02:30', text: 'Yes, we will use Slate-50 and white for primary texts. The glassmorphism borders have an opacity of 50%.' },
      { speaker: 'David (Engineering)', timestamp: '05:15', text: 'How will the responsive behavior scale on tablet? Do we wrap the Kanban cards?' },
      { speaker: 'Elena (Design)', timestamp: '06:00', text: 'Yes, on tablet and mobile we will collapse the sidebar into a burger menu and wrap lists vertically.' }
    ],
    summary: 'The team reviewed UI feedback for the new web console. Approved the dark slate palette and glassmorphism styling parameters. Discussed layout transitions on tablet and mobile viewports, emphasizing accessible typography and responsive sidebar behavior.',
    keyPoints: [
      'Theme confirmed: background `#0F172A`, cards `#1E293B`, primary highlights `#3B82F6`.',
      'Mobile layout will utilize a collapsible hamburger navigation panel.',
      'Button contrast levels optimized to conform to WCAG AA guidelines.'
    ],
    decisions: [
      'Approved the dark theme styling token configurations.',
      'Set mobile layout responsive breakpoint at 1024px.'
    ],
    actionItems: [
      { id: 'task-6', task: 'Implement Tailwind config custom slate tokens', assignee: 'Elena R.', priority: 'Medium', deadline: '2026-06-22', status: 'In Progress' },
      { id: 'task-7', task: 'Develop responsive mobile drawer navigation', assignee: 'Elena R.', priority: 'High', deadline: '2026-06-23', status: 'Pending' }
    ]
  },
  {
    id: 'meet-4',
    name: 'Kafka Event Broker Migration Review',
    uploadDate: '2026-06-20',
    status: 'Pending',
    duration: '15:20',
    description: 'Post-migration health check and kafka topic configuration review.',
    transcript: [
      { speaker: 'Alex (DevOps)', timestamp: '00:10', text: 'This meeting is for the Kafka topic setup check. We have created new topics for transcripts, summaries, and action items.' },
      { speaker: 'David (Engineering)', timestamp: '01:50', text: 'I am seeing some lag in the transcription summarizer consumers. Let\'s verify partition replication count.' }
    ],
    summary: 'Review of the freshly migrated Kafka brokers and corresponding partition topics. Ingestion topics are operational, but some ingestion lag is under review.',
    keyPoints: [
      'Topics created: `meeting.created`, `meeting.transcribed`, `meeting.summarized`.',
      'Replication factor is set to 3 for stability across regions.'
    ],
    decisions: [
      'Retain existing broker configs while consumer lag is investigated.'
    ],
    actionItems: [
      { id: 'task-8', task: 'Investigate Kafka partition replication lag on staging', assignee: 'Alex M.', priority: 'High', deadline: '2026-06-21', status: 'In Progress' }
    ]
  }
];

const initialNotifications = [
  { id: 'notif-1', type: 'success', title: 'Processing Complete', message: 'Meeting "Q3 Product Strategy Alignment" has been processed.', time: '2 hours ago', read: false },
  { id: 'notif-2', type: 'info', title: 'Summary Generated', message: 'AI generated a new summary for "Weekly Ingestion Architecture Sync".', time: '1 day ago', read: true },
  { id: 'notif-3', type: 'warning', title: 'Action Item Update', message: 'Deadline for "Increase API Gateway request buffer sizes" is approaching.', time: '3 hours ago', read: false }
];

const initialServices = [
  { name: 'API Gateway', status: 'Healthy', responseTime: 12, load: 34 },
  { name: 'Meeting Service', status: 'Healthy', responseTime: 18, load: 22 },
  { name: 'Kafka', status: 'Healthy', responseTime: 8, load: 45 },
  { name: 'Transcription Service', status: 'Healthy', responseTime: 245, load: 68 },
  { name: 'Summarization Service', status: 'Healthy', responseTime: 512, load: 50 },
  { name: 'Action Item Service', status: 'Healthy', responseTime: 45, load: 15 },
  { name: 'Search Service', status: 'Healthy', responseTime: 32, load: 28 },
  { name: 'Notification Service', status: 'Healthy', responseTime: 14, load: 10 },
  { name: 'PostgreSQL', status: 'Healthy', responseTime: 4, load: 41 }
];

export const MeetingProvider = ({ children }) => {
  const [meetings, setMeetings] = useState(initialMeetings);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [services, setServices] = useState(initialServices);
  const [activePage, setActivePage] = useState('dashboard');
  const [currentMeetingId, setCurrentMeetingId] = useState('meet-1');
  const [searchQuery, setSearchQuery] = useState('');

  // Periodically update service metrics to make the health dashboard look "alive"
  useEffect(() => {
    const interval = setInterval(() => {
      setServices(prev => prev.map(s => {
        // Add minor fluctuations
        const change = Math.floor(Math.random() * 5) - 2;
        const newLoad = Math.min(Math.max(s.load + change, 5), 95);
        let newResponseTime = s.responseTime;
        if (s.name === 'Transcription Service' || s.name === 'Summarization Service') {
          newResponseTime = Math.min(Math.max(s.responseTime + (Math.floor(Math.random() * 21) - 10), 150), 600);
        } else {
          newResponseTime = Math.min(Math.max(s.responseTime + (Math.floor(Math.random() * 5) - 2), 2), 60);
        }

        // Randomly simulate sub-service spikes
        let status = 'Healthy';
        if (newLoad > 85) status = 'Degraded';

        return { ...s, responseTime: newResponseTime, load: newLoad, status };
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const addMeeting = (meeting) => {
    const newId = `meet-${Date.now()}`;
    const newMeetingObj = {
      id: newId,
      name: meeting.name || 'Untitled Meeting',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
      duration: meeting.duration || '00:00',
      description: meeting.description || '',
      transcript: [],
      summary: 'AI summary is currently being generated. This takes about 5 seconds...',
      keyPoints: [],
      decisions: [],
      actionItems: []
    };

    setMeetings(prev => [newMeetingObj, ...prev]);
    
    // Add Notification about uploading
    const uploadNotification = {
      id: `notif-u-${Date.now()}`,
      type: 'info',
      title: 'Meeting Uploaded',
      message: `"${newMeetingObj.name}" is now processing.`,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [uploadNotification, ...prev]);

    // Simulate system background processing
    setTimeout(() => {
      setMeetings(prev => prev.map(m => {
        if (m.id === newId) {
          return {
            ...m,
            status: 'Processed',
            duration: meeting.duration || '12:45',
            transcript: [
              { speaker: 'Host', timestamp: '00:01', text: `Welcome to the ${meeting.name} session. Let's record key elements.` },
              { speaker: 'AI Agent', timestamp: '00:25', text: 'All audio signals are verified. Recording in high quality.' },
              { speaker: 'Participant', timestamp: '01:10', text: `Great! The description is: ${meeting.description || 'Not provided'}` },
              { speaker: 'Host', timestamp: '02:00', text: 'Let\'s conclude the check and review next steps.' }
            ],
            summary: `This is an AI-generated summary for the uploaded meeting: "${meeting.name}". The discussion focused on the initial setup, recording credentials, and review of: ${meeting.description || 'No description provided'}.`,
            keyPoints: [
              'Initiated session and verified participant connection channels.',
              `Reviewed meeting context: ${meeting.description || 'None'}.`,
              'Established timeline for subsequent progress follow-ups.'
            ],
            decisions: [
              'Set current session scope based on user input.',
              'Archived session recording under processed directory.'
            ],
            actionItems: [
              {
                id: `task-a-${Date.now()}`,
                task: `Follow up on items discussed in: ${meeting.name}`,
                assignee: 'Current User',
                priority: 'Medium',
                deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                status: 'Pending'
              }
            ]
          };
        }
        return m;
      }));

      // Add success notification
      const successNotification = {
        id: `notif-s-${Date.now()}`,
        type: 'success',
        title: 'Processing Complete',
        message: `Meeting "${newMeetingObj.name}" has been successfully processed and summarized.`,
        time: 'Just now',
        read: false
      };
      setNotifications(prev => [successNotification, ...prev]);
    }, 6000);
  };

  const updateActionItemStatus = (itemId, newStatus) => {
    setMeetings(prevMeetings => {
      return prevMeetings.map(meet => {
        const hasItem = meet.actionItems.some(item => item.id === itemId);
        if (hasItem) {
          return {
            ...meet,
            actionItems: meet.actionItems.map(item => 
              item.id === itemId ? { ...item, status: newStatus } : item
            )
          };
        }
        return meet;
      });
    });
  };

  const markNotificationRead = (notificationId) => {
    setNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Helper selectors
  const getActionItems = () => {
    const items = [];
    meetings.forEach(meet => {
      meet.actionItems.forEach(item => {
        items.push({
          ...item,
          meetingId: meet.id,
          meetingName: meet.name
        });
      });
    });
    return items;
  };

  const selectMeeting = (id) => {
    setCurrentMeetingId(id);
    setActivePage('meeting-details');
  };

  return (
    <MeetingContext.Provider value={{
      meetings,
      notifications,
      services,
      activePage,
      setActivePage,
      currentMeetingId,
      setCurrentMeetingId,
      selectMeeting,
      searchQuery,
      setSearchQuery,
      addMeeting,
      updateActionItemStatus,
      markNotificationRead,
      markAllNotificationsRead,
      actionItems: getActionItems()
    }}>
      {children}
    </MeetingContext.Provider>
  );
};

export const useMeetings = () => {
  const context = useContext(MeetingContext);
  if (!context) {
    throw new Error('useMeetings must be used within a MeetingProvider');
  }
  return context;
};
