import React, { useState } from 'react';
import { ArrowLeft, Upload, FileText, Check, AlertCircle, Download, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription } from '../ui/alert';

interface ImportFileScreenProps {
  onBack: () => void;
}

export function ImportFileScreen({ onBack }: ImportFileScreenProps) {
  const [uploadStep, setUploadStep] = useState<'select' | 'upload' | 'mapping' | 'preview' | 'complete'>('select');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [importType, setImportType] = useState('grades');

  const importTypes = [
    { value: 'grades', label: 'Notes', description: 'Importer des notes par matière et période' },
    { value: 'attendance', label: 'Présences', description: 'Importer les données de présence/absence' },
    { value: 'students', label: 'Élèves', description: 'Ajouter de nouveaux élèves à la classe' },
    { value: 'behavior', label: 'Comportement', description: 'Importer des observations comportementales' }
  ];

  const sampleData = [
    { nom: 'Diallo', prenom: 'Aminata', classe: '3ème A', matiere: 'Mathématiques', note: '14', coefficient: '2' },
    { nom: 'Sow', prenom: 'Fatou', classe: '2nde B', matiere: 'Mathématiques', note: '16', coefficient: '2' },
    { nom: 'Ba', prenom: 'Aïcha', classe: '1ère C', matiere: 'Mathématiques', note: '18', coefficient: '2' }
  ];

  const columnMapping = [
    { csvColumn: 'nom', targetField: 'lastName', mapped: true },
    { csvColumn: 'prenom', targetField: 'firstName', mapped: true },
    { csvColumn: 'classe', targetField: 'class', mapped: true },
    { csvColumn: 'matiere', targetField: 'subject', mapped: true },
    { csvColumn: 'note', targetField: 'grade', mapped: true },
    { csvColumn: 'coefficient', targetField: 'coefficient', mapped: true }
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadStep('upload');
      simulateUpload();
    }
  };

  const simulateUpload = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => setUploadStep('mapping'), 500);
      }
    }, 200);
  };

  const handleImport = () => {
    setUploadStep('complete');
    setTimeout(() => {
      alert('Import terminé avec succès !');
    }, 1000);
  };

  const downloadTemplate = () => {
    const csvContent = `nom,prenom,classe,matiere,note,coefficient
Diallo,Aminata,3ème A,Mathématiques,14,2
Sow,Fatou,2nde B,Mathématiques,16,2
Ba,Aïcha,1ère C,Mathématiques,18,2`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `template_${importType}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-bold text-gray-900">Import de fichier</h1>
            <p className="text-sm text-gray-600">
              {uploadStep === 'select' && 'Sélectionnez le type d\'import'}
              {uploadStep === 'upload' && 'Téléchargement en cours...'}
              {uploadStep === 'mapping' && 'Vérification des colonnes'}
              {uploadStep === 'preview' && 'Aperçu des données'}
              {uploadStep === 'complete' && 'Import terminé !'}
            </p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-4">
          {[
            { key: 'select', label: '1' },
            { key: 'upload', label: '2' },
            { key: 'mapping', label: '3' },
            { key: 'complete', label: '4' }
          ].map((step, index) => (
            <div key={step.key} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                uploadStep === step.key 
                  ? 'bg-[var(--schuldata-primary)] text-white'
                  : ['mapping', 'complete'].includes(uploadStep) && index < 2
                  ? 'bg-green-500 text-white'
                  : uploadStep === 'complete' && index < 3
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {(['mapping', 'complete'].includes(uploadStep) && index < 2) || 
                 (uploadStep === 'complete' && index < 3) ? <Check className="w-4 h-4" /> : step.label}
              </div>
              {index < 3 && (
                <div className={`w-8 h-0.5 ${
                  (['mapping', 'complete'].includes(uploadStep) && index < 1) || 
                  (uploadStep === 'complete' && index < 2)
                    ? 'bg-green-500' 
                    : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-4">
        {/* Step 1: Select Import Type */}
        {uploadStep === 'select' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <h2 className="font-medium text-gray-900 mb-3">Type d'import</h2>
              <Select value={importType} onValueChange={setImportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {importTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-600 mt-2">
                {importTypes.find(t => t.value === importType)?.description}
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-medium text-gray-900">Modèle de fichier</h2>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={downloadTemplate}
                >
                  <Download className="w-4 h-4 mr-1" />
                  Télécharger modèle
                </Button>
              </div>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Utilisez le modèle CSV fourni pour assurer une importation correcte. 
                  Formats supportés: CSV, Excel (.xlsx)
                </AlertDescription>
              </Alert>
            </div>

            <div className="bg-white rounded-lg p-6">
              <div className="text-center">
                <label 
                  htmlFor="file-upload"
                  className="cursor-pointer group"
                >
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 group-hover:border-[var(--schuldata-primary)] transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4 group-hover:text-[var(--schuldata-primary)]" />
                    <h3 className="font-medium text-gray-900 mb-2">Sélectionner un fichier</h3>
                    <p className="text-sm text-gray-600">
                      Glissez-déposez votre fichier ici ou cliquez pour sélectionner
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      CSV, Excel - Maximum 10MB
                    </p>
                  </div>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Upload Progress */}
        {uploadStep === 'upload' && (
          <div className="bg-white rounded-lg p-6">
            <div className="text-center mb-6">
              <FileText className="w-12 h-12 text-[var(--schuldata-primary)] mx-auto mb-4" />
              <h2 className="font-medium text-gray-900 mb-2">Téléchargement en cours</h2>
              <p className="text-sm text-gray-600">{selectedFile?.name}</p>
            </div>
            
            <div className="space-y-3">
              <Progress value={uploadProgress} className="w-full" />
              <div className="flex justify-between text-sm text-gray-600">
                <span>{uploadProgress}% terminé</span>
                <span>{selectedFile && (selectedFile.size / 1024).toFixed(1)} KB</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Column Mapping */}
        {uploadStep === 'mapping' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <h2 className="font-medium text-gray-900 mb-3">Correspondance des colonnes</h2>
              <p className="text-sm text-gray-600 mb-4">
                Vérifiez que les colonnes de votre fichier correspondent aux champs requis
              </p>
              
              <div className="space-y-3">
                {columnMapping.map((mapping, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="font-medium text-gray-900">{mapping.csvColumn}</span>
                      <span className="text-gray-500">→</span>
                      <span className="text-gray-600">{mapping.targetField}</span>
                    </div>
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-medium text-gray-900">Aperçu des données</h2>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setUploadStep('preview')}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Voir aperçu complet
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      {Object.keys(sampleData[0]).map((key) => (
                        <th key={key} className="text-left p-2 font-medium text-gray-900">
                          {key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sampleData.slice(0, 3).map((row, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        {Object.values(row).map((value, cellIndex) => (
                          <td key={cellIndex} className="p-2 text-gray-700">
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-3 text-xs text-gray-500 text-center">
                3 lignes sur 156 • Aperçu limité
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setUploadStep('select')}
              >
                Retour
              </Button>
              <Button 
                className="flex-1 bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                onClick={handleImport}
              >
                Importer les données
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Complete */}
        {uploadStep === 'complete' && (
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="font-bold text-gray-900 mb-2">Import terminé avec succès !</h2>
            <p className="text-gray-600 mb-4">
              156 lignes importées • 3 erreurs détectées et ignorées
            </p>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
              <h3 className="font-medium text-green-900 mb-2">Résumé de l'import</h3>
              <div className="text-sm text-green-800 space-y-1">
                <p>✅ 153 notes ajoutées avec succès</p>
                <p>⚠️ 3 lignes ignorées (données manquantes)</p>
                <p>📊 Moyennes mises à jour automatiquement</p>
                <p>🔔 Notifications envoyées aux parents</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => alert('Téléchargement du rapport')}
              >
                Télécharger rapport
              </Button>
              <Button 
                className="flex-1 bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                onClick={onBack}
              >
                Terminer
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}