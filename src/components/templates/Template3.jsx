export default function Template3({ data }) {
  const { personalData, education, experience, skills, profileSummary } = data;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-white p-8 max-w-4xl mx-auto" id="cv-template">
      <div className="bg-white shadow-xl rounded-lg overflow-hidden">
        {/* Header gradient */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-8">
          <div className="flex items-center gap-6">
            {personalData?.photo ? (
              <img 
                src={personalData.photo} 
                alt="Foto" 
                className="w-24 h-24 rounded-full object-cover border-2 border-white"
              />
            ) : null}
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{personalData.fullName || 'Nama Lengkap'}</h1>
              <p className="text-xl opacity-90">{personalData.jobTitle || 'Job Title'}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm opacity-80">
                <span>✉ {personalData.email || '-'}</span>
                <span>📱 {personalData.phone || '-'}</span>
                <span>📍 {personalData.address || '-'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          {profileSummary && (
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-purple-600 mb-3 flex items-center gap-2">
                <span className="w-12 h-1 bg-purple-600"></span>
                Ringkasan Profil
              </h2>
              <p className="text-gray-700">{profileSummary}</p>
            </div>
          )}

          {experience && experience.length > 0 && experience.some(e => e.company) && (
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-pink-500 mb-3 flex items-center gap-2">
                <span className="w-12 h-1 bg-pink-500"></span>
                Pengalaman Kerja
              </h2>
              {experience.filter(e => e.company).map((exp, index) => (
                <div key={index} className="mb-4 pl-4 border-l-4 border-purple-300">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-purple-600 font-medium">{exp.company}</p>
                  {exp.description && <p className="text-gray-600 mt-1">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}

          {education && education.length > 0 && education.some(e => e.institution) && (
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-purple-600 mb-3 flex items-center gap-2">
                <span className="w-12 h-1 bg-purple-600"></span>
                Pendidikan
              </h2>
              {education.filter(e => e.institution).map((edu, index) => (
                <div key={index} className="mb-3 pl-4 border-l-4 border-pink-300">
                  <h3 className="text-lg font-semibold text-gray-900">{edu.institution}</h3>
                  <p className="text-purple-600">{edu.major} - {edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {skills && skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-pink-500 mb-3 flex items-center gap-2">
                <span className="w-12 h-1 bg-pink-500"></span>
                Keahlian
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span key={index} className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-full font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}