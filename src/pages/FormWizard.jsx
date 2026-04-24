import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCV } from '../context/CVContext';
import { useFormWizard } from '../hooks/useFormWizard';
import { validatePersonalData } from '../utils/validation';
import { v4 as uuidv4 } from 'uuid';

import ProgressBar from '../components/common/ProgressBar';
import Button from '../components/common/Button';
import PersonalDataForm from '../components/forms/PersonalDataForm';
import EducationForm from '../components/forms/EducationForm';
import ExperienceForm from '../components/forms/ExperienceForm';
import SkillsForm from '../components/forms/SkillsForm';
import ProfileSummaryForm from '../components/forms/ProfileSummaryForm';

const STEPS = ['Data Diri', 'Pendidikan', 'Pengalaman', 'Keahlian', 'Ringkasan'];

export default function FormWizard() {
  const navigate = useNavigate();
  const { state, dispatch } = useCV();
  const { currentStep, nextStep, prevStep, isFirstStep, isLastStep } = useFormWizard(5);

  const [formData, setFormData] = useState({
    personalData: { fullName: '', email: '', phone: '', address: '', jobTitle: '', photo: null },
    education: [{ institution: '', major: '', year: '' }],
    experience: [{ company: '', position: '', description: '', startDate: '', endDate: '' }],
    skills: [],
    profileSummary: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (state.currentCV) {
      setFormData(state.currentCV.data);
    }
  }, [state.currentCV]);

  const handleNext = () => {
    // Validate current step
    if (currentStep === 0) {
      const validation = validatePersonalData(formData.personalData);
      if (!validation.isValid) {
        setErrors(validation.errors);
        return;
      }
      setErrors({});
    }

    if (isLastStep) {
      handleSubmit();
    } else {
      nextStep();
    }
  };

  const handleSubmit = () => {
    const cvId = state.currentCV?.id || uuidv4();
    const cvData = {
      id: cvId,
      title: `CV - ${formData.personalData.fullName || 'Tanpa Nama'}`,
      createdAt: state.currentCV?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      templateId: state.selectedTemplate || 'template1',
      data: formData,
    };

    dispatch({ type: 'SAVE_CV', payload: cvData });
    dispatch({ type: 'SET_CURRENT_CV', payload: cvData });
    dispatch({ type: 'SET_STEP', payload: 0 });
    navigate('/templates');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalDataForm
            data={formData.personalData}
            onChange={(data) => setFormData({ ...formData, personalData: data })}
            errors={errors}
          />
        );
      case 1:
        return (
          <EducationForm
            data={formData.education}
            onChange={(data) => setFormData({ ...formData, education: data })}
          />
        );
      case 2:
        return (
          <ExperienceForm
            data={formData.experience}
            onChange={(data) => setFormData({ ...formData, experience: data })}
          />
        );
      case 3:
        return (
          <SkillsForm
            data={formData.skills}
            onChange={(data) => setFormData({ ...formData, skills: data })}
          />
        );
      case 4:
        return (
          <ProfileSummaryForm
            data={formData.profileSummary}
            onChange={(data) => setFormData({ ...formData, profileSummary: data })}
            cvData={formData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Buat CV Baru</h1>
          <p className="text-gray-600">Isi data dulu ya guys</p>
        </div>

        {/* Progress Bar */}
        <ProgressBar
          currentStep={currentStep}
          totalSteps={5}
          steps={STEPS}
        />

        {/* Form Content */}
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8 mb-6">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            variant="secondary"
            onClick={prevStep}
            disabled={isFirstStep}
          >
            Kembali
          </Button>
          <Button onClick={handleNext}>
            {isLastStep ? 'Pilih Template' : 'Selanjutnya'}
          </Button>
        </div>
      </div>
    </div>
  );
}
