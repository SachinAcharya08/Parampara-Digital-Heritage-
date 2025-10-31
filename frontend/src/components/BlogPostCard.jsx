import React, { useState, useRef, useEffect } from 'react';
import { 
  HeartIcon, 
  HeartFilledIcon, 
  CommentIcon, 
  ShareIcon, 
  SparklesIcon, 
  MapPinIcon, 
  CloseIcon, 
  SpinnerIcon 
} from './icons';
import { generateContent, generateContentWithMaps } from './Gemini';

const BlogPostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [isAiMenuOpen, setAiMenuOpen] = useState(false);
  const [activeAiTool, setActiveAiTool] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [aiResult, setAiResult] = useState({});
  const [question, setQuestion] = useState('');
  const [userLocation, setUserLocation] = useState(null);

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [localComments, setLocalComments] = useState([]);

  const aiMenuRef = useRef(null);

  const toggleComments = () => setShowComments(v => !v);

  const handleCommentSubmit = e => {
    e.preventDefault();
    const text = commentText.trim();
    if (!text) return;
    setLocalComments(prev => [text, ...prev]);
    setCommentText('');
    setShowComments(true);
  };

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      position => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      error => {
        console.warn('Could not get user location:', error);
      }
    );
  }, []);

  useEffect(() => {
    const handleClickOutside = event => {
      if (aiMenuRef.current && !aiMenuRef.current.contains(event.target)) {
        setAiMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => (isLiked ? prev - 1 : prev + 1));
  };

  const handleAiAction = async tool => {
    setAiMenuOpen(false);
    setActiveAiTool(tool);
    if (aiResult[tool] && tool !== 'qa') return;

    setAiLoading(true);
    setAiError(null);
    try {
      let result;
      if (tool === 'summary') {
        const prompt = `Summarize this post in two sentences:\n\nTitle: ${post.title}\nCaption: ${post.caption}`;
        result = await generateContent(prompt);
      } else if (tool === 'map') {
        const prompt = `Find the location of "${post.title}" on Google Maps.`;
        result = await generateContentWithMaps(prompt, userLocation);
      } else if (tool === 'qa') {
        if (!question) {
          setAiError('Please enter a question.');
          setAiLoading(false);
          return;
        }
        const prompt = `Based on this post, answer the question.\nTitle: ${post.title}\nCaption: ${post.caption}\nQuestion: "${question}"`;
        result = await generateContent(prompt);
      }
      setAiResult(prev => ({ ...prev, [tool]: result }));
    } catch (error) {
      setAiError(error.message || 'An unexpected error occurred.');
    } finally {
      setAiLoading(false);
    }
  };

  const closeAiTool = () => {
    setActiveAiTool(null);
    setAiError(null);
    setQuestion('');
  };

  const AiToolResult = () => {
    if (!activeAiTool) return null;

    const resultData = aiResult[activeAiTool];

    const renderContent = () => {
      if (aiLoading)
        return (
          <div className="flex justify-center items-center p-8">
            <SpinnerIcon className="w-8 h-8 text-[#C99A45]" />
          </div>
        );

      if (aiError)
        return <p className="text-red-600 p-4 bg-red-50 rounded-lg">{aiError}</p>;

      if (!resultData) return null;

      if (activeAiTool === 'summary')
        return <p className="text-gray-700">{resultData}</p>;

      if (activeAiTool === 'map')
        return (
          <div>
            <p className="text-gray-700 mb-4">{resultData.text}</p>
            {resultData.mapUri && (
              <a
                href={resultData.mapUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-bold text-white bg-[#C99A45] hover:bg-[#b5893d] transition-colors duration-300 self-start px-4 py-2 rounded-lg"
              >
                View on Google Maps
                <MapPinIcon className="w-5 h-5 ml-2" />
              </a>
            )}
          </div>
        );

      if (activeAiTool === 'qa')
        return (
          <div>
            <p className="font-semibold text-gray-800 mb-2">Q: {question}</p>
            <p className="text-gray-700">A: {resultData}</p>
          </div>
        );
    };

    return (
      <div className="mt-4 p-4 bg-stone-100 rounded-lg border border-stone-200">
        <div className="flex justify-between items-center mb-3">
          <h4 className="text-lg font-bold text-[#4A5A3C] capitalize">
            {activeAiTool === 'qa' ? 'Ask a question' : activeAiTool}
          </h4>
          <button onClick={closeAiTool} className="p-1 rounded-full hover:bg-stone-200">
            <CloseIcon className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {activeAiTool === 'qa' && !aiResult.qa && (
          <form
            onSubmit={e => {
              e.preventDefault();
              handleAiAction('qa');
            }}
            className="flex gap-2 mb-4"
          >
            <input
              type="text"
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder="Ask anything about this post..."
              className="flex-grow w-full px-3 py-2 text-[#4A5A3C] bg-white border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C99A45] transition"
            />
            <button
              type="submit"
              disabled={aiLoading || !question}
              className="bg-[#C99A45] text-white font-bold px-4 py-2 rounded-md hover:bg-[#b5893d] transition-all disabled:bg-stone-300"
            >
              {aiLoading ? <SpinnerIcon className="w-5 h-5" /> : 'Ask'}
            </button>
          </form>
        )}

        {renderContent()}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
      {/* Author */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center">
          <img
            className="w-12 h-12 rounded-full mr-4 object-cover"
            src={post.authorAvatar}
            alt={post.author}
          />
          <div>
            <p className="font-bold text-[#4A5A3C] text-lg">{post.author}</p>
            <p className="text-sm text-gray-500">{post.date}</p>
          </div>
        </div>

        <div className="relative" ref={aiMenuRef}>
          <button
            onClick={() => setAiMenuOpen(!isAiMenuOpen)}
            className="p-2 rounded-full text-gray-500 hover:bg-stone-100 hover:text-[#C99A45] transition-colors"
          >
            <SparklesIcon className="w-6 h-6" />
          </button>

          {isAiMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-20 border border-stone-200">
              <div className="py-1">
                <button
                  onClick={() => handleAiAction('summary')}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-stone-100"
                >
                  Summarize
                </button>
                <button
                  onClick={() => handleAiAction('map')}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-stone-100"
                >
                  Find on Map
                </button>
                <button
                  onClick={() => {
                    setAiMenuOpen(false);
                    setActiveAiTool('qa');
                    setAiResult(prev => ({ ...prev, qa: null }));
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-stone-100"
                >
                  Ask about this post
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Post content */}
      <div className="px-5 pb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h3>
        <p className="text-[#4A5A3C]">{post.caption}</p>
      </div>

      <img
        className="w-full h-auto object-cover max-h-[40rem]"
        src={post.imageUrl}
        alt={post.title}
      />

      {/* Like + comment bar */}
      <div className="px-5 py-3 flex justify-between items-center text-sm text-gray-600">
        <div className="flex items-center">
          <span className="w-4 h-4 text-[#933636] mr-1">
            <HeartFilledIcon />
          </span>
          <span>{likeCount.toLocaleString()}</span>
        </div>

        <button
          onClick={toggleComments}
          className={`flex items-center gap-2 text-sm ${showComments ? 'text-[#4A5A3C]' : 'text-gray-600'}`}
        >
          <CommentIcon className="w-5 h-5" />
          <span>{post.comments + localComments.length}</span>
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <div className="mt-2 px-5 pb-4 border-t border-gray-200">
          <form onSubmit={handleCommentSubmit} className="flex gap-2">
            <input
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-3 py-2 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C99A45]"
            />
            <button type="submit" className="bg-[#C99A45] text-white px-4 py-2 rounded-md">
              Post
            </button>
          </form>

          <ul className="mt-3 space-y-2">
            {localComments.length === 0 ? (
              <li className="text-sm text-gray-500">No comments yet — be the first!</li>
            ) : (
              localComments.map((c, i) => (
                <li key={i} className="bg-gray-50 px-3 py-2 rounded-md text-sm text-[#4A5A3C]">
                  {c}
                </li>
              ))
            )}
          </ul>
        </div>
      )}

      {/* Interaction buttons */}
      <div className="border-t border-gray-200 flex justify-around items-center">
        <button
          onClick={handleLike}
          className={`flex-1 flex justify-center items-center py-3 ${
            isLiked ? 'text-[#933636]' : 'text-gray-600 hover:bg-gray-100 hover:text-[#4A5A3C]'
          }`}
        >
          {isLiked ? <HeartFilledIcon className="w-6 h-6" /> : <HeartIcon className="w-6 h-6" />}
          <span className="ml-2 font-semibold">Like</span>
        </button>
        <button
          onClick={toggleComments}
          className="flex-1 flex justify-center items-center py-3 text-gray-600 hover:bg-gray-100 hover:text-[#4A5A3C]"
        >
          <CommentIcon className="w-6 h-6" />
          <span className="ml-2 font-semibold">Comment</span>
        </button>
        <button className="flex-1 flex justify-center items-center py-3 text-gray-600 hover:bg-gray-100 hover:text-[#4A5A3C]">
          <ShareIcon className="w-6 h-6" />
          <span className="ml-2 font-semibold">Share</span>
        </button>
      </div>

      {activeAiTool && <AiToolResult />}
    </div>
  );
};

export default BlogPostCard;
