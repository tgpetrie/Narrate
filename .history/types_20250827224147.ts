
import React from 'react';

export interface SlideData {
  id: number;
  title: string;
  narration: string;
  duration: string;
  Visual: React.FC<any>;
  data?: any;
}
