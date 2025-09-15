'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { readingScheduleAssistant } from '@/ai/flows/reading-schedule-assistant';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { CalendarDays, Loader2 } from 'lucide-react';
import type { Story } from '@/types';

const formSchema = z.object({
  readingPace: z.string().min(1, 'الرجاء اختيار معدل القراءة.'),
});

interface ScheduleToolProps {
  story: Story;
}

export default function ScheduleTool({ story }: ScheduleToolProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [schedule, setSchedule] = useState<{ suggestedSchedule: string; notificationFrequency: string } | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      readingPace: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setSchedule(null);
    try {
      const result = await readingScheduleAssistant({
        storyTitle: story.title,
        numberOfChapters: story.chapters.length,
        readingPace: values.readingPace,
      });
      setSchedule(result);
    } catch (error) {
      console.error(error);
      toast({
        title: 'حدث خطأ',
        description: 'لم نتمكن من إنشاء جدول القراءة. الرجاء المحاولة مرة أخرى.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }
  
  const resetAndClose = () => {
    setOpen(false);
    setSchedule(null);
    setLoading(false);
    form.reset();
  }

  return (
    <Dialog open={open} onOpenChange={resetAndClose}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg">
          <CalendarDays className="me-2 h-5 w-5" />
          تنظيم جدول قراءة
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">تنظيم جدول القراءة لـ "{story.title}"</DialogTitle>
          <DialogDescription>
            اختر معدل القراءة الذي يناسبك وسنقوم بإنشاء جدول مقترح لك.
          </DialogDescription>
        </DialogHeader>
        {!schedule && (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="readingPace"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>معدل القراءة</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر المعدل..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="فصل واحد في اليوم">فصل واحد في اليوم</SelectItem>
                        <SelectItem value="فصلان في اليوم">فصلان في اليوم</SelectItem>
                        <SelectItem value="ثلاثة فصول في الأسبوع">ثلاثة فصول في الأسبوع</SelectItem>
                        <SelectItem value="خمسة فصول في الأسبوع">خمسة فصول في الأسبوع</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  {loading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                  إنشاء الجدول
                </Button>
              </DialogFooter>
            </form>
          </Form>
        )}
        {schedule && (
          <div className="space-y-4 pt-4 text-sm">
            <h3 className="font-bold">الجدول المقترح:</h3>
            <p className="p-4 bg-muted rounded-md whitespace-pre-wrap">{schedule.suggestedSchedule}</p>
            <h3 className="font-bold">تكرار الإشعارات:</h3>
            <p className="p-4 bg-muted rounded-md">{schedule.notificationFrequency}</p>
            <DialogFooter>
               <Button onClick={resetAndClose}>إغلاق</Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
