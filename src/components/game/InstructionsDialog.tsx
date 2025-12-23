import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Mouse, Flag, Bomb, Target } from 'lucide-react';

interface InstructionsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const InstructionsDialog = ({ open, onOpenChange }: InstructionsDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground flex items-center gap-2">
            <Bomb className="w-5 h-5 text-primary" />
            Hướng dẫn chơi
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-sm">
          <div className="flex gap-3 items-start">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Mục tiêu</h3>
              <p className="text-muted-foreground">
                Mở tất cả các ô không chứa mìn mà không bị nổ.
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Mouse className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Chuột trái</h3>
              <p className="text-muted-foreground">
                Click để mở ô. Nếu ô có số, đó là số mìn xung quanh ô đó.
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Flag className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Chuột phải</h3>
              <p className="text-muted-foreground">
                Click để cắm cờ đánh dấu vị trí bạn nghĩ có mìn.
              </p>
            </div>
          </div>

          <div className="bg-muted/30 p-3 rounded-lg">
            <h3 className="font-semibold text-foreground mb-2">Độ khó</h3>
            <ul className="text-muted-foreground space-y-1">
              <li>• <span className="text-green-400">Dễ:</span> 9×9, 10 mìn</li>
              <li>• <span className="text-yellow-400">Trung bình:</span> 16×16, 40 mìn</li>
              <li>• <span className="text-red-400">Khó:</span> 16×30, 99 mìn</li>
            </ul>
          </div>

          <div className="bg-primary/5 border border-primary/20 p-3 rounded-lg">
            <p className="text-muted-foreground text-xs">
              💡 <span className="text-foreground">Mẹo:</span> Bắt đầu từ góc hoặc cạnh để có nhiều thông tin hơn!
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
