import { useLanguage } from '@/contexts/LanguageContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface BranchSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  branches: any[];
  onSelectBranch: (branchId: number) => void;
}

export default function BranchSelectorModal({
  isOpen,
  onClose,
  branches,
  onSelectBranch,
}: BranchSelectorModalProps) {
  const { language } = useLanguage();

  const getBranchName = (branch: any) => {
    if (language === 'ar') return branch.nameAr;
    if (language === 'fr') return branch.nameFr;
    return branch.name;
  };

  const handleSelectBranch = (branchId: number) => {
    onSelectBranch(branchId);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {language === 'ar' ? 'اختر الفرع' : language === 'fr' ? 'Choisir une succursale' : 'Select Branch'}
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-3 py-4">
          {branches?.map((branch) => (
            <Button
              key={branch.id}
              onClick={() => handleSelectBranch(branch.id)}
              variant="outline"
              className="h-auto py-3 text-base font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {getBranchName(branch)}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
