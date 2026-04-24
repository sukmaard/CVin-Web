export default function Template1({ data }) {
  const { personalData, education, experience, skills, profileSummary } = data;

  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" id="cv-template">
      <div className="flex items-start gap-6 border-b-4 border-blue-500 pb-6 mb-6">
        {personalData?.photo && (
          <img 
            src={personalData.photo} 
            alt="Foto" 
            className="w-24 h-24 rounded-full object-cover border-2 border-blue-500 flex-shrink-0"
          />
        )}
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{personalData.fullName || 'Nama Lengkap'}</h1>
          <p className="text-lg text-blue-500 font-medium">{personalData.jobTitle || 'Job Title'}</p>
          <div className="text-gray-600 mt-3 space-y-1">
            <p>{personalData.email || 'email@email.com'} | {personalData.phone || '0812-xxx-xxx'}</p>
            <p>{personalData.address || 'Alamat'}</p>
          </div>
        </div>
      </div>

      {profileSummary && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-blue-500 mb-3 border-b border-gray-200 pb-2">Ringkasan Profil</h2>
          <p className="text-gray-700 leading-relaxed">{profileSummary}</p>
        </div>
      )}

      {experience && experience.length > 0 && experience.some(e => e.company) && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-blue-500 mb-3 border-b border-gray-200 pb-2">Pengalaman Kerja</h2>
          {experience.filter(e => e.company).map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                <span className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</span>
              </div>
              <p className="text-blue-500 font-medium">{exp.company}</p>
              {exp.description && <p className="text-gray-600 mt-1 whitespace-pre-line">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {education && education.length > 0 && education.some(e => e.institution) && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-blue-500 mb-3 border-b border-gray-200 pb-2">Pendidikan</h2>
          {education.filter(e => e.institution).map((edu, index) => (
            <div key={index} className="mb-3">
              <h3 className="text-lg font-semibold text-gray-900">{edu.institution}</h3>
              <p className="text-gray-600">{edu.major} | {edu.year}</p>
            </div>
          ))}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-blue-500 mb-3 border-b border-gray-200 pb-2">Keahlian</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span key={index} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}