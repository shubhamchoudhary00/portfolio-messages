'use client';

import React, { useState, useEffect } from 'react';
import { Trash2, Mail, Phone, User, Clock, MessageSquare } from 'lucide-react';
import axios from 'axios';

// TypeScript interface for the message structure
interface Message {
  _id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
  updatedAt: string;
  __v: { $numberInt: string };
}



export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  

  // Function to handle message deletion
  const handleDelete = async (messageId: string) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        setLoading(true);
        // Replace this with your actual API call
        const res=await axios.post("/api/delete",{id:messageId});
        const {data}=res;
        
        // For demo purposes, just remove from state
        if(data.success){
          setMessages(prevMessages => 
            prevMessages.filter(msg => msg._id !== messageId)
          );
        }
        
      } catch (error) {
        console.error('Error deleting message:', error);
        alert('Error deleting message. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  // Function to get relative time
  const getRelativeTime = (timestamp: string): string => {
   
    return new Date(timestamp).toLocaleString("en-US",{timeZone:"Asia/Kolkata"}); // Just the date part
  };


  const getMessages=async()=>{
    setLoading(true);

    try{
      const res=await axios.get("/api");
      const {data}=res.data
      console.log(data);
      setMessages(data)
    }catch(error){
      console.log("error");
    }finally{
      setLoading(false);

    }
  }

  useEffect(()=>{
    getMessages();
  },[])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Messages Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Manage all your received messages
          </p>
          <div className="mt-4 inline-flex items-center px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200">
            <MessageSquare className="h-5 w-5 text-indigo-600 mr-2" />
            <span className="text-sm font-medium text-gray-700">
              {messages.length} Total Messages
            </span>
          </div>
        </div>

        {/* Messages Grid */}
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No messages found</h3>
            <p className="text-gray-500">Messages will appear here when you receive them.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {messages.map((message) => (
              <div
                key={message._id}
                className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Card Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {message.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {getRelativeTime(message.createdAt)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(message._id)}
                      disabled={loading}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200 disabled:opacity-50"
                      title="Delete message"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center space-x-3 text-sm">
                      <Mail className="h-4 w-4 text-indigo-500 flex-shrink-0" />
                      <span className="text-gray-700 break-all">{message.email}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <Phone className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{message.phone}</span>
                    </div>
                  </div>

                  {/* Message Content */}
                  <div className="mb-4">
                    <div className="flex items-start space-x-2 mb-2">
                      <MessageSquare className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-gray-900">Message:</span>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 ml-6">
                      <p className="text-gray-700 text-sm leading-relaxed break-words">
                        {message.message}
                      </p>
                    </div>
                  </div>

                  {/* Timestamps */}
                  <div className="border-t border-gray-100 pt-4 space-y-2">
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      <span className="font-medium">Created:</span>
                      <span>{getRelativeTime(message.createdAt)}</span>
                    </div>
                    {message.createdAt !== message.updatedAt && (
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span className="font-medium">Updated:</span>
                        <span>{getRelativeTime(message.updatedAt)}</span>
                      </div>
                    )}
                  </div>

                  {/* Message ID (for debugging/reference) */}
                  <div className="mt-2 text-xs text-gray-400 font-mono">
                    ID: {message._id.slice(-8)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
              <span className="text-gray-700">Processing...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}