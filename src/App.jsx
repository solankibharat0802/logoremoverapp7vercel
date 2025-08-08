

// import React, { useState, useRef, useEffect } from 'react';

// // Defining icons as inline SVG components
// const Video = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M12 10l-1.638 1.638-4.225-4.225L12 10zM2 13v-2h20v2H2z" />
//     <rect width="20" height="15" x="2" y="3" rx="2" ry="2" />
//     <path d="M17 19l-1.638 1.638-4.225-4.225L17 19z" />
//   </svg>
// );
// const Image = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
//     <circle cx="8.5" cy="8.5" r="1.5"/>
//     <path d="M21 15l-5.6-5.6c-.3-.3-.7-.5-1.1-.5H9c-.4 0-.8.2-1.1.5l-2.4 2.4"/>
//   </svg>
// );
// const Download = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
//     <polyline points="7 10 12 15 17 10"/>
//     <line x1="12" x2="12" y1="15" y2="3"/>
//   </svg>
// );
// const Cog = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
//     <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
//   </svg>
// );
// const CircleDot = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <circle cx="12" cy="12" r="10"/>
//     <circle cx="12" cy="12" r="1"/>
//   </svg>
// );
// const ChevronUp = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M18 15l-6-6-6 6"/>
//   </svg>
// );
// const ChevronDown = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M6 9l6 6 6-6"/>
//   </svg>
// );
// const ChevronLeft = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M15 18l-6-6 6-6"/>
//   </svg>
// );
// const ChevronRight = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M9 18l6-6-6-6"/>
//   </svg>
// );

// export default function App() {
//   const [videoFiles, setVideoFiles] = useState([]);
//   const [logoFile, setLogoFile] = useState(null);
//   const [logoPosition, setLogoPosition] = useState({ x: 10, y: 10, corner: 'top-left' });
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [message, setMessage] = useState('Upload your videos and logo to begin.');
//   const [processedVideos, setProcessedVideos] = useState([]);
//   const [jobId, setJobId] = useState(null);

//   const [savedLogos, setSavedLogos] = useState([]);
//   const [newLogoName, setNewLogoName] = useState('');
//   const [selectedSavedLogoId, setSelectedSavedLogoId] = useState('');

//   const videoPreviewRef = useRef(null);
//   const pollingIntervalRef = useRef(null);

//   const BACKEND_URL = 'http://localhost:3000';

//   useEffect(() => {
//     try {
//       const storedLogos = localStorage.getItem('savedLogos');
//       if (storedLogos) {
//         setSavedLogos(JSON.parse(storedLogos));
//       }
//     } catch (e) {
//       console.error("Failed to load logos from localStorage:", e);
//     }
    
//     const storedJobId = sessionStorage.getItem('currentJobId');
//     if (storedJobId) {
//       setJobId(storedJobId);
//       startPolling(storedJobId);
//     }

//     return () => {
//       if (pollingIntervalRef.current) {
//         clearInterval(pollingIntervalRef.current);
//       }
//     };
//   }, []);

//   const startPolling = (currentJobId) => {
//     if (!currentJobId) {
//       console.error('No job ID provided to start polling.');
//       setMessage('Failed to start video processing. Please try again.');
//       return;
//     }
    
//     setMessage(`Videos are in the queue. Processing job ${currentJobId}...`);
//     sessionStorage.setItem('currentJobId', currentJobId);
    
//     if (pollingIntervalRef.current) {
//       clearInterval(pollingIntervalRef.current);
//     }

//     pollingIntervalRef.current = setInterval(async () => {
//       try {
//         const response = await fetch(`${BACKEND_URL}/job-status/${currentJobId}`);
        
//         if (response.status === 404) {
//           clearInterval(pollingIntervalRef.current);
//           setMessage('Job completed! Fetching download links...');
          
//           const processedResponse = await fetch(`${BACKEND_URL}/processed-files/${currentJobId}`);
//           if (processedResponse.ok) {
//             const files = await processedResponse.json();
//             setProcessedVideos(files);
//             setMessage('All videos converted successfully! You can now download them.');
//           } else {
//             setMessage('Job completed, but download links are not available. Please try again.');
//             console.error('Failed to fetch processed files:', await processedResponse.text());
//           }
//           setJobId(null);
//           sessionStorage.removeItem('currentJobId');
//           return;
//         }
        
//         const result = await response.json();

//         if (response.status === 200 && result.status === 'complete') {
//           clearInterval(pollingIntervalRef.current);
//           setProcessedVideos(result.processedFiles);
//           setMessage('All videos converted successfully! You can now download them.');
//           setJobId(null);
//           sessionStorage.removeItem('currentJobId');
//         } else if (result.status === 'failed') {
//           clearInterval(pollingIntervalRef.current);
//           setMessage(`Error: ${result.message || 'One or more videos failed to process.'}`);
//           setJobId(null);
//           sessionStorage.removeItem('currentJobId');
//         }
//       } catch (error) {
//         console.error("Error polling job status:", error);
//         setMessage(`Error polling server. Please check the backend connection.`);
//         clearInterval(pollingIntervalRef.current);
//         setJobId(null);
//         sessionStorage.removeItem('currentJobId');
//       }
//     }, 5000);
//   };
  
//   const handleDownload = (videoUrl, videoName) => {
//     const link = document.createElement('a');
//     link.href = `${BACKEND_URL}${videoUrl}`;
//     link.download = videoName;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const handleDownloadAll = async () => {
//     if (processedVideos.length === 0) {
//       setMessage('No videos to download.');
//       return;
//     }
//     setMessage('Starting all downloads...');
//     for (const video of processedVideos) {
//       handleDownload(video.url, video.name);
//       await new Promise(resolve => setTimeout(resolve, 500)); 
//     }
//     setMessage('All available videos have been downloaded.');
//   };

//   const handleVideoChange = (e) => {
//     const files = Array.from(e.target.files);
//     setVideoFiles(files);
//     setProcessedVideos([]);
//     setMessage(files.length > 0 ? `${files.length} video(s) selected.` : 'Upload your videos and logo to begin.');
//   };

//   const handleNewLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setMessage(`Logo file '${file.name}' selected. Please name it.`);
//       setLogoFile(file);
//       setNewLogoName(file.name.split('.')[0]);
//       setSelectedSavedLogoId('');
//     } else {
//       setMessage('Upload your videos and logo to begin.');
//       setLogoFile(null);
//       setNewLogoName('');
//     }
//   };

//   const saveCurrentLogo = async () => {
//     if (!logoFile || !newLogoName.trim()) {
//       setMessage('Please upload a logo and provide a name to save.');
//       return;
//     }

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       const base64Data = reader.result;
//       const newLogoEntry = {
//         id: Date.now().toString(),
//         name: newLogoName.trim(),
//         base64Data: base64Data,
//         type: logoFile.type
//       };

//       const updatedSavedLogos = [...savedLogos, newLogoEntry];
//       setSavedLogos(updatedSavedLogos);
//       localStorage.setItem('savedLogos', JSON.stringify(updatedSavedLogos));
//       setMessage(`Logo '${newLogoName.trim()}' saved successfully!`);
//       setSelectedSavedLogoId(newLogoEntry.id);
//     };
//     reader.readAsDataURL(logoFile);
//   };

//   const handleSavedLogoSelect = (e) => {
//     const logoId = e.target.value;
//     setSelectedSavedLogoId(logoId);

//     if (logoId === '') {
//       setLogoFile(null);
//       setMessage('Upload your videos and logo to begin.');
//       setNewLogoName('');
//       return;
//     }

//     const selectedLogo = savedLogos.find(logo => logo.id === logoId);
//     if (selectedLogo) {
//       const byteCharacters = atob(selectedLogo.base64Data.split(',')[1]);
//       const byteNumbers = new Array(byteCharacters.length);
//       for (let i = 0; i < byteCharacters.length; i++) {
//         byteNumbers[i] = byteCharacters.charCodeAt(i);
//       }
//       const byteArray = new Uint8Array(byteNumbers);
//       const blob = new Blob([byteArray], { type: selectedLogo.type || 'image/png' });
      
//       const fileLikeObject = new File([blob], selectedLogo.name, { type: selectedLogo.type || 'image/png' });

//       setLogoFile(fileLikeObject);
//       setMessage(`Using saved logo: '${selectedLogo.name}'`);
//       setNewLogoName(selectedLogo.name);
//     }
//   };

//   const handlePositionChange = (corner) => {
//     setLogoPosition(prev => {
//       const padding = 10;
//       let newX = '0';
//       let newY = '0';
//       switch(corner) {
//         case 'top-left':
//           newX = padding;
//           newY = padding;
//           break;
//         case 'top-right':
//           newX = `main_w-overlay_w-${padding}`;
//           newY = padding;
//           break;
//         case 'bottom-left':
//           newX = padding;
//           newY = `main_h-overlay_h-${padding}`;
//           break;
//         case 'bottom-right':
//           newX = `main_w-overlay_w-${padding}`;
//           newY = `main_h-overlay_h-${padding}`;
//           break;
//         case 'center':
//           newX = '(main_w-overlay_w)/2';
//           newY = '(main_h-overlay_h)/2';
//           break;
//       }
//       return { x: newX, y: newY, corner };
//     });
//   };

//   const processVideos = async () => {
//     if (!videoFiles.length || !logoFile) {
//       setMessage('Please upload both videos and a logo.');
//       return;
//     }

//     setIsProcessing(true);
//     setProcessedVideos([]);
//     setMessage('Uploading files and adding to processing queue...');

//     const formData = new FormData();
//     videoFiles.forEach((file) => {
//       formData.append(`videos`, file);
//     });
//     formData.append('logo', logoFile);
//     formData.append('logoPosition', JSON.stringify({ ...logoPosition, size: 20 }));

//     try {
//       const response = await fetch(`${BACKEND_URL}/process-video`, {
//         method: 'POST',
//         body: formData,
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.error || 'Failed to queue videos on server.');
//       }

//       const result = await response.json();
//       const newJobId = result.jobId;

//       setJobId(newJobId);
//       startPolling(newJobId);

//     } catch (error) {
//       console.error("Error processing videos:", error);
//       setMessage(`Error: ${error.message}. Please ensure your backend server is running and accessible.`);
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const logoPreviewUrl = logoFile ? URL.createObjectURL(logoFile) : null;

//   return (
//     <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 font-sans flex flex-col items-center">
//       <header className="mb-8 text-center">
//         <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
//           AI Logo Overlay Tool (Server-Based)
//         </h1>
//         <p className="text-gray-400 max-w-xl">
//           Upload your videos and a logo, set the logo's position, and convert them all via a backend server.
//         </p>
//       </header>

//       <main className="w-full max-w-4xl bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8 space-y-8">
//         {/* Upload Section */}
//         <section className="flex flex-col sm:flex-row gap-6">
//           <div className="flex-1 p-6 bg-gray-700 rounded-xl border border-gray-600 space-y-4">
//             <h2 className="text-xl font-semibold flex items-center gap-2">
//               <Video className="w-6 h-6 text-purple-400" />
//               Upload Videos
//             </h2>
//             <p className="text-sm text-gray-400">Select multiple video files to convert.</p>
//             <label className="flex items-center justify-center w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 transition-colors rounded-xl cursor-pointer font-bold">
//               {isProcessing ? (
//                 <div className="flex items-center">
//                   <Cog className="w-5 h-5 animate-spin mr-2" />
//                   Uploading...
//                 </div>
//               ) : (
//                 'Choose Videos'
//               )}
//               <input type="file" multiple onChange={handleVideoChange} className="hidden" accept="video/mp4,video/mov" />
//             </label>
//             {videoFiles.length > 0 && (
//               <p className="text-sm text-gray-300 mt-2">
//                 Selected: {videoFiles.length} video(s)
//               </p>
//             )}
//           </div>

//           <div className="flex-1 p-6 bg-gray-700 rounded-xl border border-gray-600 space-y-4">
//             <h2 className="text-xl font-semibold flex items-center gap-2">
//               <Image className="w-6 h-6 text-pink-400" />
//               Manage Logos
//             </h2>
//             <p className="text-sm text-gray-400 mb-2">Choose a saved logo or upload a new one.</p>
            
//             {/* Dropdown for saved logos */}
//             {savedLogos.length > 0 && (
//               <div className="mb-4">
//                 <label htmlFor="saved-logo-select" className="block text-sm font-medium text-gray-300 mb-1">
//                   Select Saved Logo:
//                 </label>
//                 <select
//                   id="saved-logo-select"
//                   value={selectedSavedLogoId}
//                   onChange={handleSavedLogoSelect}
//                   className="w-full p-2 rounded-md bg-gray-600 border border-gray-500 text-white focus:ring-purple-500 focus:border-purple-500"
//                 >
//                   <option value="">-- Upload New Logo --</option>
//                   {savedLogos.map(logo => (
//                     <option key={logo.id} value={logo.id}>
//                       {logo.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             )}

//             {/* New Logo Upload Section */}
//             {(selectedSavedLogoId === '' || savedLogos.length === 0) && (
//               <div className="space-y-4">
//                 <label className="flex items-center justify-center w-full px-4 py-3 bg-pink-600 hover:bg-pink-700 transition-colors rounded-xl cursor-pointer font-bold">
//                   {isProcessing ? (
//                       <div className="flex items-center">
//                         <Cog className="w-5 h-5 animate-spin mr-2" />
//                         Uploading...
//                       </div>
//                     ) : (
//                       'Upload New Logo'
//                     )}
//                   <input type="file" onChange={handleNewLogoUpload} className="hidden" accept="image/png,image/jpeg" />
//                 </label>
//                 {logoFile && (
//                   <>
//                     <p className="text-sm text-gray-300 mt-2">
//                       New Logo: {logoFile.name}
//                     </p>
//                     <input
//                       type="text"
//                       placeholder="Name this logo (e.g., My Channel Logo)"
//                       value={newLogoName}
//                       onChange={(e) => setNewLogoName(e.target.value)}
//                       className="w-full p-2 rounded-md bg-gray-600 border border-gray-500 text-white placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500"
//                     />
//                     <button
//                       onClick={saveCurrentLogo}
//                       disabled={!logoFile || !newLogoName.trim()}
//                       className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 transition-colors rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Save Logo
//                     </button>
//                   </>
//                 )}
//               </div>
//             )}

//             {/* Display current logo name if selected from saved */}
//             {selectedSavedLogoId !== '' && logoFile && (
//               <p className="text-sm text-gray-300 mt-2">
//                 Currently using: {logoFile.name}
//               </p>
//             )}
//           </div>
//         </section>

//         {/* Position and Preview Section */}
//         {(videoFiles.length > 0 || logoFile) && (
//           <section className="bg-gray-700 p-6 rounded-2xl border border-gray-600">
//             <h2 className="text-xl font-semibold mb-4 text-center">
//               Position Your Logo
//             </h2>
//             <div className="flex flex-col lg:flex-row gap-6 items-center">
//               {/* Position Buttons */}
//               <div className="grid grid-cols-3 gap-2 w-full lg:w-auto">
//                 <button
//                   onClick={() => handlePositionChange('top-left')}
//                   className={`p-3 bg-gray-600 rounded-lg transition-all ${logoPosition.corner === 'top-left' ? 'ring-2 ring-purple-400 scale-105' : 'hover:bg-gray-500'}`}
//                 >
//                   <ChevronUp className="w-5 h-5 mx-auto -mb-1" />
//                   <ChevronLeft className="w-5 h-5 mx-auto" />
//                 </button>
//                 <button
//                   onClick={() => handlePositionChange('center')}
//                   className={`p-3 bg-gray-600 rounded-lg transition-all ${logoPosition.corner === 'center' ? 'ring-2 ring-purple-400 scale-105' : 'hover:bg-gray-500'}`}
//                 >
//                   <CircleDot className="w-5 h-5 mx-auto" />
//                 </button>
//                 <button
//                   onClick={() => handlePositionChange('top-right')}
//                   className={`p-3 bg-gray-600 rounded-lg transition-all ${logoPosition.corner === 'top-right' ? 'ring-2 ring-purple-400 scale-105' : 'hover:bg-gray-500'}`}
//                 >
//                   <ChevronUp className="w-5 h-5 mx-auto -mb-1" />
//                   <ChevronRight className="w-5 h-5 mx-auto" />
//                 </button>
//                 <div className="col-span-3 h-2"></div>
//                 <button
//                   onClick={() => handlePositionChange('bottom-left')}
//                   className={`p-3 bg-gray-600 rounded-lg transition-all ${logoPosition.corner === 'bottom-left' ? 'ring-2 ring-purple-400 scale-105' : 'hover:bg-gray-500'}`}
//                 >
//                   <ChevronDown className="w-5 h-5 mx-auto -mt-1" />
//                   <ChevronLeft className="w-5 h-5 mx-auto" />
//                 </button>
//                 <div className="col-span-1"></div>
//                 <button
//                   onClick={() => handlePositionChange('bottom-right')}
//                   className={`p-3 bg-gray-600 rounded-lg transition-all ${logoPosition.corner === 'bottom-right' ? 'ring-2 ring-purple-400 scale-105' : 'hover:bg-gray-500'}`}
//                 >
//                   <ChevronDown className="w-5 h-5 mx-auto -mt-1" />
//                   <ChevronRight className="w-5 h-5 mx-auto" />
//                 </button>
//               </div>

//               {/* Live Preview */}
//               <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border-2 border-gray-600 mt-4 lg:mt-0">
//                 <video
//                   ref={videoPreviewRef}
//                   src={videoFiles.length > 0 ? URL.createObjectURL(videoFiles[0]) : null}
//                   className="w-full h-full object-contain"
//                   autoPlay
//                   muted
//                   loop
//                 ></video>
//                 {logoPreviewUrl && (
//                   <img
//                     src={logoPreviewUrl}
//                     alt="Logo Preview"
//                     style={{
//                       position: 'absolute',
//                       width: `20%`,
//                       maxWidth: '100%',
//                       height: 'auto',
//                       top: logoPosition.corner === 'center' ? '50%' : logoPosition.corner.includes('top') ? '10px' : 'unset',
//                       bottom: logoPosition.corner.includes('bottom') ? '10px' : 'unset',
//                       left: logoPosition.corner === 'center' ? '50%' : logoPosition.corner.includes('left') ? '10px' : 'unset',
//                       right: logoPosition.corner.includes('right') ? '10px' : 'unset',
//                       transform: logoPosition.corner === 'center' ? 'translate(-50%, -50%)' : 'none',
//                     }}
//                   />
//                 )}
//                 {(!videoFiles.length && !logoFile) && (
//                   <div className="absolute inset-0 flex items-center justify-center text-gray-500">
//                     <p>Upload files to see a preview.</p>
//                   </div>
//                 )}
//                 {videoFiles.length > 0 && (
//                   <div className="absolute inset-0 pointer-events-none"></div>
//                 )}
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Action and Status Section */}
//         <section className="text-center space-y-4">
//           <button
//             onClick={processVideos}
//             disabled={isProcessing || !videoFiles.length || !logoFile}
//             className="flex items-center justify-center w-full px-6 py-4 text-xl font-bold rounded-xl transition-all duration-300
//                        bg-gradient-to-r from-purple-600 to-pink-600 text-white
//                        hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed
//                        shadow-lg hover:shadow-xl transform hover:-translate-y-1"
//           >
//             {isProcessing ? (
//               <>
//                 <Cog className="w-6 h-6 animate-spin mr-2" />
//                 Adding to Queue...
//               </>
//             ) : (
//               'Convert Videos'
//             )}
//           </button>
//           <p className="text-gray-400 text-sm mt-4">
//             {message}
//           </p>
//         </section>
        
//         {/* Download Section (conditionally rendered) */}
//         {processedVideos.length > 0 && (
//           <section className="bg-gray-700 p-6 rounded-2xl border border-gray-600">
//             <h2 className="text-xl font-semibold mb-4 text-center">
//               Processed Videos ({processedVideos.length})
//             </h2>
//             <ul className="space-y-3 mb-4">
//               {processedVideos.map((video, index) => (
//                 <li key={index} className="flex flex-col sm:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl border border-gray-600 shadow-md">
//                   <p className="text-gray-300 break-all text-center sm:text-left mb-2 sm:mb-0">
//                     {video.name}
//                   </p>
//                   <button
//                     onClick={() => handleDownload(video.url, video.name)}
//                     className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 transition-colors rounded-lg font-bold mt-2 sm:mt-0"
//                   >
//                     <Download className="w-5 h-5" />
//                     Download
//                   </button>
//                 </li>
//               ))}
//             </ul>
//             {processedVideos.length > 0 && (
//               <button
//                 onClick={handleDownloadAll}
//                 className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 transition-colors rounded-xl font-bold flex items-center justify-center gap-2"
//               >
//                 <Download className="w-5 h-5" />
//                 Download All Videos
//               </button>
//             )}
//           </section>
//         )}
//       </main>

//       {/* Disclaimer */}
//       <footer className="mt-8 text-center text-gray-500 text-xs max-w-md">
//         <p>This application processes files on a server. Your files will be uploaded for conversion.</p>
//       </footer>
//     </div>
//   );
// }


import React, { useState, useRef, useEffect } from 'react';

// Defining icons as inline SVG components
const Video = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 10l-1.638 1.638-4.225-4.225L12 10zM2 13v-2h20v2H2z" />
    <rect width="20" height="15" x="2" y="3" rx="2" ry="2" />
    <path d="M17 19l-1.638 1.638-4.225-4.225L17 19z" />
  </svg>
);
const Image = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <path d="M21 15l-5.6-5.6c-.3-.3-.7-.5-1.1-.5H9c-.4 0-.8.2-1.1.5l-2.4 2.4"/>
  </svg>
);
const Download = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" x2="12" y1="15" y2="3"/>
  </svg>
);
const Cog = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>
);
const CircleDot = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="1"/>
  </svg>
);
const ChevronUp = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 15l-6-6-6 6"/>
  </svg>
);
const ChevronDown = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9l6 6 6-6"/>
  </svg>
);
const ChevronLeft = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 18l-6-6 6-6"/>
  </svg>
);
const ChevronRight = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 18l6-6-6-6"/>
  </svg>
);

export default function App() {
  const [videoFiles, setVideoFiles] = useState([]);
  const [logoFile, setLogoFile] = useState(null);
  // Hardcoded logo position to bottom-left
  const [logoPosition, setLogoPosition] = useState({ x: 10, y: `main_h-overlay_h-10`, corner: 'bottom-left' });
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState('Upload your videos and logo to begin.');
  const [processedVideos, setProcessedVideos] = useState([]);
  const [jobId, setJobId] = useState(null);

  const [savedLogos, setSavedLogos] = useState([]);
  const [newLogoName, setNewLogoName] = useState('');
  const [selectedSavedLogoId, setSelectedSavedLogoId] = useState('');

  const videoPreviewRef = useRef(null);
  const pollingIntervalRef = useRef(null);

  const BACKEND_URL = 'http://srv945655.hstgr.cloud:3000';

  useEffect(() => {
    try {
      const storedLogos = localStorage.getItem('savedLogos');
      if (storedLogos) {
        setSavedLogos(JSON.parse(storedLogos));
      }
    } catch (e) {
      console.error("Failed to load logos from localStorage:", e);
    }
    
    const storedJobId = sessionStorage.getItem('currentJobId');
    if (storedJobId) {
      setJobId(storedJobId);
      startPolling(storedJobId);
    }

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, []);

  const startPolling = (currentJobId) => {
    if (!currentJobId) {
      console.error('No job ID provided to start polling.');
      setMessage('Failed to start video processing. Please try again.');
      return;
    }
    
    setMessage(`Videos are in the queue. Processing job ${currentJobId}...`);
    sessionStorage.setItem('currentJobId', currentJobId);
    
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }

    pollingIntervalRef.current = setInterval(async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/job-status/${currentJobId}`);
        
        if (response.status === 404) {
          clearInterval(pollingIntervalRef.current);
          setMessage('Job completed! Fetching download links...');
          
          const processedResponse = await fetch(`${BACKEND_URL}/processed-files/${currentJobId}`);
          if (processedResponse.ok) {
            const files = await processedResponse.json();
            setProcessedVideos(files);
            setMessage('All videos converted successfully! You can now download them.');
          } else {
            setMessage('Job completed, but download links are not available. Please try again.');
            console.error('Failed to fetch processed files:', await processedResponse.text());
          }
          setJobId(null);
          sessionStorage.removeItem('currentJobId');
          return;
        }
        
        const result = await response.json();

        if (response.status === 200 && result.status === 'complete') {
          clearInterval(pollingIntervalRef.current);
          setProcessedVideos(result.processedFiles);
          setMessage('All videos converted successfully! You can now download them.');
          setJobId(null);
          sessionStorage.removeItem('currentJobId');
        } else if (result.status === 'failed') {
          clearInterval(pollingIntervalRef.current);
          setMessage(`Error: ${result.message || 'One or more videos failed to process.'}`);
          setJobId(null);
          sessionStorage.removeItem('currentJobId');
        }
      } catch (error) {
        console.error("Error polling job status:", error);
        setMessage(`Error polling server. Please check the backend connection.`);
        clearInterval(pollingIntervalRef.current);
        setJobId(null);
        sessionStorage.removeItem('currentJobId');
      }
    }, 5000);
  };
  
  const handleDownload = (videoUrl, videoName) => {
    const link = document.createElement('a');
    link.href = `${BACKEND_URL}${videoUrl}`;
    link.download = videoName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadAll = async () => {
    if (processedVideos.length === 0) {
      setMessage('No videos to download.');
      return;
    }
    setMessage('Starting all downloads...');
    for (const video of processedVideos) {
      handleDownload(video.url, video.name);
      await new Promise(resolve => setTimeout(resolve, 500)); 
    }
    setMessage('All available videos have been downloaded.');
  };

  const handleVideoChange = (e) => {
    const files = Array.from(e.target.files);
    setVideoFiles(files);
    setProcessedVideos([]);
    setMessage(files.length > 0 ? `${files.length} video(s) selected.` : 'Upload your videos and logo to begin.');
  };

  const handleNewLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMessage(`Logo file '${file.name}' selected. Please name it.`);
      setLogoFile(file);
      setNewLogoName(file.name.split('.')[0]);
      setSelectedSavedLogoId('');
    } else {
      setMessage('Upload your videos and logo to begin.');
      setLogoFile(null);
      setNewLogoName('');
    }
  };

  const saveCurrentLogo = async () => {
    if (!logoFile || !newLogoName.trim()) {
      setMessage('Please upload a logo and provide a name to save.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result;
      const newLogoEntry = {
        id: Date.now().toString(),
        name: newLogoName.trim(),
        base64Data: base64Data,
        type: logoFile.type
      };

      const updatedSavedLogos = [...savedLogos, newLogoEntry];
      setSavedLogos(updatedSavedLogos);
      localStorage.setItem('savedLogos', JSON.stringify(updatedSavedLogos));
      setMessage(`Logo '${newLogoName.trim()}' saved successfully!`);
      setSelectedSavedLogoId(newLogoEntry.id);
    };
    reader.readAsDataURL(logoFile);
  };

  const handleSavedLogoSelect = (e) => {
    const logoId = e.target.value;
    setSelectedSavedLogoId(logoId);

    if (logoId === '') {
      setLogoFile(null);
      setMessage('Upload your videos and logo to begin.');
      setNewLogoName('');
      return;
    }

    const selectedLogo = savedLogos.find(logo => logo.id === logoId);
    if (selectedLogo) {
      const byteCharacters = atob(selectedLogo.base64Data.split(',')[1]);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: selectedLogo.type || 'image/png' });
      
      const fileLikeObject = new File([blob], selectedLogo.name, { type: selectedLogo.type || 'image/png' });

      setLogoFile(fileLikeObject);
      setMessage(`Using saved logo: '${selectedLogo.name}'`);
      setNewLogoName(selectedLogo.name);
    }
  };

  // Removed handlePositionChange function
  
  const processVideos = async () => {
    if (!videoFiles.length || !logoFile) {
      setMessage('Please upload both videos and a logo.');
      return;
    }

    setIsProcessing(true);
    setProcessedVideos([]);
    setMessage('Uploading files and adding to processing queue...');

    const formData = new FormData();
    videoFiles.forEach((file) => {
      formData.append(`videos`, file);
    });
    formData.append('logo', logoFile);
    
    // Pass the hardcoded logoPosition to the backend
    formData.append('logoPosition', JSON.stringify({ ...logoPosition, size: 20 }));

    try {
      const response = await fetch(`${BACKEND_URL}/process-video`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to queue videos on server.');
      }

      const result = await response.json();
      const newJobId = result.jobId;

      setJobId(newJobId);
      startPolling(newJobId);

    } catch (error) {
      console.error("Error processing videos:", error);
      setMessage(`Error: ${error.message}. Please ensure your backend server is running and accessible.`);
    } finally {
      setIsProcessing(false);
    }
  };

  const logoPreviewUrl = logoFile ? URL.createObjectURL(logoFile) : null;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 font-sans flex flex-col items-center">
      <header className="mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          AI Logo Overlay Tool (Server-Based)
        </h1>
        <p className="text-gray-400 max-w-xl">
          Upload your videos and a logo, set the logo's position, and convert them all via a backend server.
        </p>
      </header>

      <main className="w-full max-w-4xl bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8 space-y-8">
        {/* Upload Section */}
        <section className="flex flex-col sm:flex-row gap-6">
          <div className="flex-1 p-6 bg-gray-700 rounded-xl border border-gray-600 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Video className="w-6 h-6 text-purple-400" />
              Upload Videos
            </h2>
            <p className="text-sm text-gray-400">Select multiple video files to convert.</p>
            <label className="flex items-center justify-center w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 transition-colors rounded-xl cursor-pointer font-bold">
              {isProcessing ? (
                <div className="flex items-center">
                  <Cog className="w-5 h-5 animate-spin mr-2" />
                  Uploading...
                </div>
              ) : (
                'Choose Videos'
              )}
              <input type="file" multiple onChange={handleVideoChange} className="hidden" accept="video/mp4,video/mov" />
            </label>
            {videoFiles.length > 0 && (
              <p className="text-sm text-gray-300 mt-2">
                Selected: {videoFiles.length} video(s)
              </p>
            )}
          </div>

          <div className="flex-1 p-6 bg-gray-700 rounded-xl border border-gray-600 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Image className="w-6 h-6 text-pink-400" />
              Manage Logos
            </h2>
            <p className="text-sm text-gray-400 mb-2">Choose a saved logo or upload a new one.</p>
            
            {/* Dropdown for saved logos */}
            {savedLogos.length > 0 && (
              <div className="mb-4">
                <label htmlFor="saved-logo-select" className="block text-sm font-medium text-gray-300 mb-1">
                  Select Saved Logo:
                </label>
                <select
                  id="saved-logo-select"
                  value={selectedSavedLogoId}
                  onChange={handleSavedLogoSelect}
                  className="w-full p-2 rounded-md bg-gray-600 border border-gray-500 text-white focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">-- Upload New Logo --</option>
                  {savedLogos.map(logo => (
                    <option key={logo.id} value={logo.id}>
                      {logo.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* New Logo Upload Section */}
            {(selectedSavedLogoId === '' || savedLogos.length === 0) && (
              <div className="space-y-4">
                <label className="flex items-center justify-center w-full px-4 py-3 bg-pink-600 hover:bg-pink-700 transition-colors rounded-xl cursor-pointer font-bold">
                  {isProcessing ? (
                      <div className="flex items-center">
                        <Cog className="w-5 h-5 animate-spin mr-2" />
                        Uploading...
                      </div>
                    ) : (
                      'Upload New Logo'
                    )}
                  <input type="file" onChange={handleNewLogoUpload} className="hidden" accept="image/png,image/jpeg" />
                </label>
                {logoFile && (
                  <>
                    <p className="text-sm text-gray-300 mt-2">
                      New Logo: {logoFile.name}
                    </p>
                    <input
                      type="text"
                      placeholder="Name this logo (e.g., My Channel Logo)"
                      value={newLogoName}
                      onChange={(e) => setNewLogoName(e.target.value)}
                      className="w-full p-2 rounded-md bg-gray-600 border border-gray-500 text-white placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500"
                    />
                    <button
                      onClick={saveCurrentLogo}
                      disabled={!logoFile || !newLogoName.trim()}
                      className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 transition-colors rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Save Logo
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Display current logo name if selected from saved */}
            {selectedSavedLogoId !== '' && logoFile && (
              <p className="text-sm text-gray-300 mt-2">
                Currently using: {logoFile.name}
              </p>
            )}
          </div>
        </section>

        {/* Position and Preview Section */}
        {(videoFiles.length > 0 || logoFile) && (
          <section className="bg-gray-700 p-6 rounded-2xl border border-gray-600">
            <h2 className="text-xl font-semibold mb-4 text-center">
              Logo Preview
            </h2>
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              
              {/* Removed position buttons */}
              <div className="lg:w-1/3">
                  <p className="text-sm text-gray-400 text-center">
                    Logo will be placed at the bottom-left corner.
                  </p>
              </div>

              {/* Live Preview */}
              <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border-2 border-gray-600 mt-4 lg:mt-0">
                <video
                  ref={videoPreviewRef}
                  src={videoFiles.length > 0 ? URL.createObjectURL(videoFiles[0]) : null}
                  className="w-full h-full object-contain"
                  autoPlay
                  muted
                  loop
                ></video>
                {logoPreviewUrl && (
                  <img
                    src={logoPreviewUrl}
                    alt="Logo Preview"
                    style={{
                      position: 'absolute',
                      width: `20%`,
                      maxWidth: '100%',
                      height: 'auto',
                      bottom: '10px',
                      left: '10px',
                    }}
                  />
                )}
                {(!videoFiles.length && !logoFile) && (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                    <p>Upload files to see a preview.</p>
                  </div>
                )}
                {videoFiles.length > 0 && (
                  <div className="absolute inset-0 pointer-events-none"></div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Action and Status Section */}
        <section className="text-center space-y-4">
          <button
            onClick={processVideos}
            // Updated disabled condition to also check if a job is in progress
            disabled={isProcessing || jobId || !videoFiles.length || !logoFile}
            className="flex items-center justify-center w-full px-6 py-4 text-xl font-bold rounded-xl transition-all duration-300
                       bg-gradient-to-r from-purple-600 to-pink-600 text-white
                       hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed
                       shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            {isProcessing || jobId ? (
              <>
                <Cog className="w-6 h-6 animate-spin mr-2" />
                Adding to Queue...
              </>
            ) : (
              'Convert Videos'
            )}
          </button>
          <p className="text-gray-400 text-sm mt-4">
            {message}
          </p>
        </section>
        
        {/* Download Section (conditionally rendered) */}
        {processedVideos.length > 0 && (
          <section className="bg-gray-700 p-6 rounded-2xl border border-gray-600">
            <h2 className="text-xl font-semibold mb-4 text-center">
              Processed Videos ({processedVideos.length})
            </h2>
            <ul className="space-y-3 mb-4">
              {processedVideos.map((video, index) => (
                <li key={index} className="flex flex-col sm:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl border border-gray-600 shadow-md">
                  <p className="text-gray-300 break-all text-center sm:text-left mb-2 sm:mb-0">
                    {video.name}
                  </p>
                  <button
                    onClick={() => handleDownload(video.url, video.name)}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 transition-colors rounded-lg font-bold mt-2 sm:mt-0"
                  >
                    <Download className="w-5 h-5" />
                    Download
                  </button>
                </li>
              ))}
            </ul>
            {processedVideos.length > 0 && (
              <button
                onClick={handleDownloadAll}
                className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 transition-colors rounded-xl font-bold flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download All Videos
              </button>
            )}
          </section>
        )}
      </main>

      {/* Disclaimer */}
      <footer className="mt-8 text-center text-gray-500 text-xs max-w-md">
        <p>This application processes files on a server. Your files will be uploaded for conversion.</p>
      </footer>
    </div>
  );
}