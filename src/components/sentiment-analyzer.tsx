"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  analyzeSentimentFromFacialExpressions,
  type AnalyzeSentimentFromFacialExpressionsOutput,
} from "@/ai/flows/analyze-sentiment-from-facial-expressions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

type FormInputs = {
  video: FileList;
};

export default function SentimentAnalyzer() {
  const { register, handleSubmit } = useForm<FormInputs>();
  const [analysisResult, setAnalysisResult] =
    useState<AnalyzeSentimentFromFacialExpressionsOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    if (!data.video[0]) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select a video file to analyze.",
      });
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const videoDataUri = await fileToDataUri(data.video[0]);
      const result = await analyzeSentimentFromFacialExpressions({ videoDataUri });
      setAnalysisResult(result);
    } catch (error) {
      console.error("Sentiment analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not analyze the video. Please try another file.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-4">
      <Alert>
        <Terminal className="h-4 w-4" />
        <AlertTitle>Facial Sentiment AI</AlertTitle>
        <AlertDescription>
            Upload a short video (max 1 min) of a person's face to analyze their sentiment.
        </AlertDescription>
      </Alert>
      <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
        <Input type="file" accept="video/*" {...register("video")} disabled={isAnalyzing} className="flex-grow"/>
        <Button type="submit" disabled={isAnalyzing}>
          {isAnalyzing ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Upload />
          )}
          <span className="sr-only">Analyze</span>
        </Button>
      </form>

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
