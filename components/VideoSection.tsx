'use client';

import { useEffect } from 'react';

export default function VideoSection() {
  useEffect(() => {
    // Wait for jQuery to be available
    const setupVideoModal = () => {
      if (typeof window !== 'undefined' && (window as any).$) {
        const $ = (window as any).$;
        
        // When modal is shown, set the video src
        $('#videoModal').on('show.bs.modal', function (e: any) {
          const button = $(e.relatedTarget);
          const videoSrc = button.data('src');
          $('#video').attr('src', videoSrc + "?autoplay=1&modestbranding=1&showinfo=0");
        });

        // When modal is hidden, remove the video src to stop playing
        $('#videoModal').on('hide.bs.modal', function () {
          $('#video').attr('src', 'about:blank');
        });
      }
    };

    // Try to setup immediately
    setupVideoModal();

    // Also try after a delay to ensure jQuery is loaded
    const timer = setTimeout(setupVideoModal, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="video wow fadeIn" data-wow-delay="0.1s">
        <div className="container">
          <button 
            type="button" 
            className="btn-play" 
            data-toggle="modal" 
            data-src="https://www.youtube.com/embed/DWRcNpR6Kdc" 
            data-target="#videoModal"
          >
            <span></span>
          </button>
        </div>
      </div>
      
      <div className="modal fade" id="videoModal" tabIndex={-1} role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-body">
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>        
              <div className="embed-responsive embed-responsive-16by9">
                <iframe 
                  className="embed-responsive-item" 
                  src="about:blank" 
                  id="video" 
                  allowFullScreen
                  allow="autoplay"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}