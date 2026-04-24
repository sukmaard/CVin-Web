export default function Template4({ data }) {
  const { personalData, education, experience, skills, profileSummary } = data;

  return (
    <div className="bg-gray-900 p-8 max-w-4xl mx-auto" id="cv-template">
      <div className="flex items-start gap-6 border-l-4 border-yellow-500 pl-6 mb-6">
        {personalData?.photo && (
          <img 
            src={personalData.photo} 
            alt="Foto" 
            className="w-20 h-20 rounded-full object-cover border-2 border-yellow-500 flex-shrink-0"
          />
        )}
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-white mb-1">{personalData.fullName || 'Nama Lengkap'}</h1>
          <p className="text-xl text-yellow-500 font-medium mb-3">{personalData.jobTitle || 'Job Title'}</p>
          <div className="flex flex-wrap gap-3 text-gray-400 text-sm">
            <span>✉ {personalData.email || '-'}</span>
            <span>📱 {personalData.phone || '-'}</span>
            <span>📍 {personalData.address || '-'}</span>
          </div>
        </div>
      </div>

      {profileSummary && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-yellow-500 mb-3 uppercase tracking-wider">Ringkasan Profil</h2>
          <p className="text-gray-300 leading-relaxed">{profileSummary}</p>
        </div>
      )}

      {experience && experience.length > 0 && experience.some(e => e.company) && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-yellow-500 mb-3 uppercase tracking-wider">Pengalaman Kerja</h2>
          {experience.filter(e => e.company).map((exp, index) => (
            <div key={index} className="mb-4 border-b border-gray-800 pb-4">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold text-white">{exp.position}</h3>
                <span className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</span>
              </div>
              <p className="text-yellow-500 font-medium mb-1">{exp.company}</p>
              {exp.description && <p className="text-gray-400 text-sm">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {education && education.length > 0 && education.some(e => e.institution) && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-yellow-500 mb-3 uppercase tracking-wider">Pendidikan</h2>
          {education.filter(e => e.institution).map((edu, index) => (
            <div key={index} className="mb-3 border-b border-gray-800 pb-3">
              <h3 className="text-lg font-semibold text-white">{edu.institution}</h3>
              <p className="text-gray-400">{edu.major} - {edu.year}</p>
            </div>
          ))}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-yellow-500 mb-3 uppercase tracking-wider">Keahlian</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span key={index} className="bg-gray-800 text-yellow-500 border border-yellow-500/30 px-4 py-2 rounded font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}