import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { FileText, Link as LinkIcon, Image as ImageIcon, Mic, Upload, X, Loader2, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const districts = [
  "Trivandrum",
  "Kollam",
  "Pathanamthitta",
  "Alappuzha",
  "Kottayam",
  "Ernakulam",
  "Thrissur",
  "Palakkad",
  "Malappuram",
  "Kozhikode",
  "Kannur",
  "Kasargod"
];

interface MultimodalInputProps {
  onAnalyze: (content: string, type: string, district: string) => void;
  isLoading: boolean;
  seniorMode: boolean;
}


export function MultimodalInput({ onAnalyze, isLoading, seniorMode }: MultimodalInputProps) {
  const [activeMode, setActiveMode] = useState('text');
  const [selectedDistrict, setSelectedDistrict] = useState("Ernakulam");
  const [textContent, setTextContent] = useState('');
  const [linkContent, setLinkContent] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (activeMode === 'text' && textContent.trim()) {
      onAnalyze(textContent, 'text', selectedDistrict);
    } else if (activeMode === 'link' && linkContent.trim()) {
      onAnalyze(linkContent, 'link', selectedDistrict);
    } else if (activeMode === 'image' && imagePreview) {
      onAnalyze(imagePreview, 'image', selectedDistrict);
    } else if (activeMode === 'audio', selectedDistrict) {
      onAnalyze('Audio analysis simulated', 'audio');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => setIsRecording(false), 3000);
    }
  };

  const loadExample = () => {
    const examples = {
      text: "URGENT: Your bank account has been suspended. Click here to verify: bit.ly/verify-now",
      link: "https://suspicious-banking-site.com/verify-account-now",
      image: "Screenshot of phishing email",
      audio: "Voice message requesting OTP"
    };
    
    if (activeMode === 'text') {
      setTextContent(examples.text);
    } else if (activeMode === 'link') {
      setLinkContent(examples.link);
    }
  };

  return (
    <Card className="border-none shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Shield className="h-6 w-6 text-blue-600" />
          </div>
          <CardTitle className={seniorMode ? 'text-2xl' : 'text-xl'}>
            {seniorMode ? 'Check Your Message' : 'Analyze Suspicious Content'}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="mb-4 rounded-lg bg-blue-50 border border-blue-200 p-4">
    <p className="font-semibold text-blue-900">
      🛡️ ScamShield is actively protecting you
    </p>
    <p className="text-sm text-blue-700 mt-1">
      Messages are checked against real scam patterns used by cyber criminals.
    </p>
  </div>

          {/* District Selection */}
<div className="space-y-2">
  <Label className={seniorMode ? 'text-lg' : ''}>
    Select District
  </Label>

  <select
    value={selectedDistrict}
    onChange={(e) => setSelectedDistrict(e.target.value)}
    className="w-full p-2 border rounded-md bg-white"
  >
    {districts.map((district) => (
      <option key={district} value={district}>
        {district}
      </option>
    ))}
  </select>
</div>

          <Tabs value={activeMode} onValueChange={setActiveMode}>
            <TabsList className="grid w-full grid-cols-4 bg-gray-100">
              <TabsTrigger 
                value="text" 
                className={`flex ${seniorMode ? 'flex-col gap-1 py-3' : 'items-center gap-2'} data-[state=active]:bg-white`}
              >
                <FileText className={seniorMode ? 'h-6 w-6' : 'h-4 w-4'} />
                <span className={seniorMode ? 'text-xs' : ''}>Text</span>
              </TabsTrigger>
              <TabsTrigger 
                value="link" 
                className={`flex ${seniorMode ? 'flex-col gap-1 py-3' : 'items-center gap-2'} data-[state=active]:bg-white`}
              >
                <LinkIcon className={seniorMode ? 'h-6 w-6' : 'h-4 w-4'} />
                <span className={seniorMode ? 'text-xs' : ''}>Link</span>
              </TabsTrigger>
              <TabsTrigger 
                value="image" 
                className={`flex ${seniorMode ? 'flex-col gap-1 py-3' : 'items-center gap-2'} data-[state=active]:bg-white`}
              >
                <ImageIcon className={seniorMode ? 'h-6 w-6' : 'h-4 w-4'} />
                <span className={seniorMode ? 'text-xs' : ''}>Image</span>
              </TabsTrigger>
              <TabsTrigger 
                value="audio" 
                className={`flex ${seniorMode ? 'flex-col gap-1 py-3' : 'items-center gap-2'} data-[state=active]:bg-white`}
              >
                <Mic className={seniorMode ? 'h-6 w-6' : 'h-4 w-4'} />
                <span className={seniorMode ? 'text-xs' : ''}>Audio</span>
              </TabsTrigger>
            </TabsList>

            {/* Text Mode */}
            <TabsContent value="text" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="text-input" className={seniorMode ? 'text-lg' : ''}>
                  Message Content
                </Label>
                <Textarea
                  id="text-input"
                  placeholder="Paste suspicious message here..."
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                  rows={seniorMode ? 10 : 8}
                  className={`resize-none ${seniorMode ? 'text-lg' : ''}`}
                />
              </div>
            </TabsContent>

            {/* Link Mode */}
            <TabsContent value="link" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="link-input" className={seniorMode ? 'text-lg' : ''}>
                  Suspicious URL
                </Label>
                <div className="flex gap-2">
                  <LinkIcon className="h-5 w-5 text-gray-400 mt-3" />
                  <Input
                    id="link-input"
                    type="url"
                    placeholder="https://suspicious-website.com"
                    value={linkContent}
                    onChange={(e) => setLinkContent(e.target.value)}
                    className={seniorMode ? 'text-lg h-12' : ''}
                  />
                </div>
                <p className={`text-muted-foreground ${seniorMode ? 'text-base' : 'text-sm'}`}>
                  {seniorMode 
                    ? 'Copy and paste any suspicious link you received'
                    : 'Paste the URL to check for phishing or malicious content'}
                </p>
              </div>
            </TabsContent>

            {/* Image Mode */}
            <TabsContent value="image" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label className={seniorMode ? 'text-lg' : ''}>
                  Upload Screenshot
                </Label>
                
                {!imagePreview ? (
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors ${seniorMode ? 'p-12' : ''}`}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className={`mx-auto text-gray-400 ${seniorMode ? 'h-16 w-16 mb-4' : 'h-12 w-12 mb-3'}`} />
                    <p className={`font-medium mb-1 ${seniorMode ? 'text-xl' : ''}`}>
                      {seniorMode ? 'Tap to Upload Image' : 'Click to upload or drag and drop'}
                    </p>
                    <p className={`text-muted-foreground ${seniorMode ? 'text-base' : 'text-sm'}`}>
                      PNG, JPG up to 10MB
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </motion.div>
                ) : (
                  <div className="relative">
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="w-full h-64 object-contain bg-gray-50 rounded-lg border"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={clearImage}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Audio Mode */}
            <TabsContent value="audio" className="space-y-4 mt-6">
              <div className="space-y-4">
                <Label className={seniorMode ? 'text-lg' : ''}>
                  Voice Message Analysis
                </Label>
                
                <div className="flex flex-col items-center gap-4 p-8 bg-gray-50 rounded-lg">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleRecording}
                    className={`rounded-full ${isRecording ? 'bg-red-500' : 'bg-blue-500'} text-white p-8 shadow-lg hover:shadow-xl transition-shadow`}
                  >
                    <Mic className={`${seniorMode ? 'h-12 w-12' : 'h-8 w-8'} ${isRecording ? 'animate-pulse' : ''}`} />
                  </motion.button>
                  
                  <p className={`font-medium ${seniorMode ? 'text-xl' : ''}`}>
                    {isRecording ? 'Recording...' : seniorMode ? 'Tap to Record' : 'Click to start recording'}
                  </p>
                  
                  {isRecording && (
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1 bg-red-500 rounded-full"
                          animate={{ height: [10, 30, 10] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                        />
                      ))}
                    </div>
                  )}
                  
                  <div className="text-center mt-4">
                    <p className={`text-muted-foreground ${seniorMode ? 'text-base' : 'text-sm'}`}>
                      Or upload an audio file
                    </p>
                    <Button type="button" variant="outline" className="mt-2">
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Audio
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isLoading || (
                activeMode === 'text' && !textContent.trim() ||
                activeMode === 'link' && !linkContent.trim() ||
                activeMode === 'image' && !imagePreview
              )}
              className={`flex-1 ${seniorMode ? 'h-14 text-lg' : 'h-11'}`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Shield className="mr-2 h-5 w-5" />
                    Check for Scam Risk                
                  </>
              )}
            </Button>
            
            {(activeMode === 'text' || activeMode === 'link') && (
              <Button
                type="button"
                variant="outline"
                onClick={loadExample}
                disabled={isLoading}
                className={seniorMode ? 'h-14 px-6' : 'h-11'}
              >
                Example
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
