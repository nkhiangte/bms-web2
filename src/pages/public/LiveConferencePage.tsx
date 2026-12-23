import React, { useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { ArrowLeft } from 'lucide-react';
import { User } from '@/types';

const { useParams, useNavigate } = ReactRouterDOM as any;

interface LiveConferencePageProps {
  user: User | null;
}

const LiveConferencePage: React.FC<LiveConferencePageProps> = ({ user }) => {
  const { roomId } = useParams();
  const navigate = useNavigate();

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!user) {
      alert("Please log in to join the live conference.");
      navigate('/login', { state: { returnTo: `/live-conference/${roomId}` } });
    }
  }, [user, navigate, roomId]);

  if (!user || !roomId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0E2038]">
        <p className="text-[#F8F6F0] font-semibold">Connecting...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#0E2038] w-full overflow-hidden">
      <div className="bg-[#142B49] border-b border-[#C5A46D]/45 px-4 sm:px-6 py-3.5 shrink-0 flex items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3 min-w-0">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C5A46D] flex-shrink-0" aria-hidden="true" />
          <h1 className="font-serif-editorial text-white font-bold text-lg sm:text-xl truncate">Live Podcast Session</h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('/podcasts')}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#C5A46D] text-[#142B49] font-bold text-sm hover:bg-[#D3B683] transition-colors flex-shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Podcasts</span>
        </button>
      </div>
      <div className="flex-grow w-full relative">
        <JitsiMeeting
          roomName={roomId}
          configOverwrite={{
            startWithAudioMuted: true,
            disableModeratorIndicator: true,
            startScreenSharing: true,
            enableEmailInStats: false,
          }}
          interfaceConfigOverwrite={{
            DISABLE_JOIN_LEAVE_NOTIFICATIONS: true
          }}
          userInfo={{
            displayName: user.displayName || 'Guest User',
            email: user.email || ''
          }}
          onApiReady={() => {}}
          getIFrameRef={(iframeRef) => {
            iframeRef.style.height = '100%';
            iframeRef.style.width = '100%';
            iframeRef.style.border = 'none';
          }}
        />
      </div>
    </div>
  );
};

export default LiveConferencePage;
