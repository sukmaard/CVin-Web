export default function Template5({ data }) {
  const { personalData, education, experience, skills, profileSummary } = data;

  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" id="cv-template">
      <div className="text-center border-b-2 border-gray-200 pb-6 mb-6">
        {personalData?.photo && (
          <img 
            src={personalData.photo} 
            alt="Foto" 
            className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
          />
        )}
        <h1 className="text-4xl font-light text-gray-900 mb-2">{personalData.fullName || 'Nama Lengkap'}</h1>
        <p className="text-lg text-gray-500 font-light">{personalData.jobTitle || 'Job Title'}</p>
        <div className="mt-4 flex justify-center gap-4 text-sm text-gray-500">
          <span>{personalData.email || '-'}</span>
          <span>|</span>
          <span>{personalData.phone || '-'}</span>
          <span>|</span>
          <span>{personalData.address || '-'}</span>
        </div>
      </div>

      {profileSummary && (
        <div className="mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-3 uppercase tracking-widest">Profil</h2>
          <p className="text-gray-600 leading-relaxed">{profileSummary}</p>
        </div>
      )}

      {experience && experience.length > 0 && experience.some(e => e.company) && (
        <div className="mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-3 uppercase tracking-widest">Pengalaman</h2>
          {experience.filter(e => e.company).map((exp, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-base font-semibold text-gray-900">{exp.position}</h3>
              <p className="text-gray-500 text-sm mb-1">{exp.company} | {exp.startDate} - {exp.endDate}</p>
              {exp.description && <p className="text-gray-600 text-sm">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {education && education.length > 0 && education.some(e => e.institution) && (
        <div className="mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-3 uppercase tracking-widest">Pendidikan</h2>
          {education.filter(e => e.institution).map((edu, index) => (
            <div key={index} className="mb-2">
              <h3 className="text-base font-semibold text-gray-900">{edu.institution}</h3>
              <p className="text-gray-500 text-sm">{edu.major} - {edu.year}</p>
            </div>
          ))}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-3 uppercase tracking-widest">Keahlian</h2>
          <p className="text-gray-600">{skills.join(' • ')}</p>
        </div>
      )}
    </div>
  );
}