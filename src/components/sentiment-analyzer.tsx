
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  analyzeSentimentFromFacialExpressions,
  type AnalyzeSentimentFromFacialExpressionsOutput,
} from "@/ai/flows/analyze-sentiment-from-facial-expressions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Camera, Video, StopCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

export default function SentimentAnalyzer() {
  const [analysisResult, setAnalysisResult] =
    useState<AnalyzeSentimentFromFacialExpressionsOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Not Supported',
          description: 'Your browser does not support camera access.',
        });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description: "Please enable camera permissions in your browser settings to use this app.",
        });
      }
    };
    getCameraPermission();
  }, [toast]);
  
  const blobToDataUri = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleStartRecording = () => {
    if (videoRef.current?.srcObject) {
      setIsRecording(true);
      setAnalysisResult(null);
      const stream = videoRef.current.srcObject as MediaStream;
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' });
      recordedChunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = async () => {
        const videoBlob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        setIsAnalyzing(true);
        try {
          const videoDataUri = await blobToDataUri(videoBlob);
          const result = await analyzeSentimentFromFacialExpressions({ videoDataUri });
          setAnalysisResult(result);
        } catch (error) {
          console.error("Sentiment analysis failed:", error);
          toast({
            variant: "destructive",
            title: "Analysis Failed",
            description: "Could not analyze the video. Please try again.",
          });
        } finally {
          setIsAnalyzing(false);
        }
      };
      
      mediaRecorderRef.current.start();
      
      setTimeout(() => {
        handleStopRecording();
      }, 5000); // Record for 5 seconds
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="space-y-4">
      <Alert>
        <Terminal className="h-4 w-4" />
        <AlertTitle>Real-time Facial Sentiment AI</AlertTitle>
        <AlertDescription>
          Use your camera to record a short video (5s) and analyze the facial sentiment.
        </AlertDescription>
      </Alert>

      <div className="relative aspect-video bg-secondary rounded-md overflow-hidden flex items-center justify-center">
        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
        {hasCameraPermission === false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                <Camera className="w-12 h-12 mb-2"/>
                <p className="text-center font-semibold">Camera access is required.</p>
                <p className="text-center text-sm">Please allow camera access in your browser.</p>
            </div>
        )}
         {isRecording && (
          <div className="absolute top-2 right-2 flex items-center gap-2 bg-red-600 text-white px-2 py-1 rounded-md text-xs">
            <Video className="w-3 h-3 animate-pulse" />
            <span>REC</span>
          </div>
        )}
      </div>

      <Button onClick={isRecording ? handleStopRecording : handleStartRecording} disabled={isAnalyzing || hasCameraPermission !== true} className="w-full">
        {isAnalyzing ? (
          <><Loader2 className="mr-2 animate-spin" /> Analyzing...</>
        ) : isRecording ? (
          <><StopCircle className="mr-2" /> Stop Recording</>
        ) : (
          <><Camera className="mr-2" /> Start 5s Analysis</>
        )}
      </Button>

      {analysisResult && (
        <div className="space-y-4 pt-4">
          <h3 className="text-md font-semibold text-center font-headline">Analysis Results</h3>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Overall Sentiment</p>
            <p className="text-2xl font-bold text-primary">{analysisResult.sentiment}</p>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span>Positive Emotion</span>
              <span>{analysisResult.positiveEmotion}%</span>
            </div>
            <Progress value={analysisResult.positiveEmotion} className="h-2 [&>div]:bg-green-500" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span>Negative Emotion</span>
              <span>{analysisResult.negativeEmotion}%</span>
            </div>
            <Progress value={analysisResult.negativeEmotion} className="h-2 [&>div]:bg-red-500" />
          </div>
        </div>
      )}
    </div>
  );
}
