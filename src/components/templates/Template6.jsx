export default function Template6({ data }) {
  const { personalData, education, experience, skills, profileSummary } = data;

  return (
    <div className="bg-amber-50 p-8 max-w-4xl mx-auto" id="cv-template">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <div className="flex gap-6 items-start">
          <div className="w-1/4 bg-amber-500 text-white p-6 rounded-lg text-center">
            {personalData?.photo ? (
              <img 
                src={personalData.photo} 
                alt="Foto" 
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-white"
              />
            ) : (
              <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold">
                {personalData.fullName?.charAt(0) || '?'}
              </div>
            )}
            <h2 className="text-lg font-bold">{personalData.jobTitle || 'Job Title'}</h2>
          </div>
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{personalData.fullName || 'Nama Lengkap'}</h1>
            <div className="text-gray-600 text-sm mb-4">
              <p>✉ {personalData.email || '-'}</p>
              <p>📱 {personalData.phone || '-'}</p>
              <p>📍 {personalData.address || '-'}</p>
            </div>

            {profileSummary && (
              <div className="mb-4">
                <p className="text-gray-700">{profileSummary}</p>
              </div>
            )}
          </div>
        </div>

        {experience && experience.length > 0 && experience.some(e => e.company) && (
          <div className="mt-6">
            <h2 className="text-xl font-bold text-amber-600 mb-3">Pengalaman Kerja</h2>
            {experience.filter(e => e.company).map((exp, index) => (
              <div key={index} className="mb-3 pl-4 border-l-2 border-amber-300">
                <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                <p className="text-amber-600 text-sm">{exp.company} | {exp.startDate} - {exp.endDate}</p>
                {exp.description && <p className="text-gray-600 text-sm mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {education && education.length > 0 && education.some(e => e.institution) && (
          <div className="mt-6">
            <h2 className="text-xl font-bold text-amber-600 mb-3">Pendidikan</h2>
            {education.filter(e => e.institution).map((edu, index) => (
              <div key={index} className="mb-2 pl-4 border-l-2 border-amber-300">
                <h3 className="font-semibold text-gray-900">{edu.institution}</h3>
                <p className="text-amber-600 text-sm">{edu.major} - {edu.year}</p>
              </div>
            ))}
          </div>
        )}

        {skills && skills.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xl font-bold text-amber-600 mb-3">Keahlian</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}