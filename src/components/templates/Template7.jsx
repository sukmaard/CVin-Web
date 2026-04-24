export default function Template7({ data }) {
  const { personalData, education, experience, skills, profileSummary } = data;

  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" id="cv-template">
      <div className="bg-emerald-600 text-white p-8 -mx-8 -mt-8 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">{personalData.fullName || 'Nama Lengkap'}</h1>
            <p className="text-xl opacity-90">{personalData.jobTitle || 'Job Title'}</p>
          </div>
          {personalData?.photo ? (
            <img 
              src={personalData.photo} 
              alt="Foto" 
              className="w-24 h-24 rounded-full object-cover border-2 border-white"
            />
          ) : (
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-4xl font-bold">
              {personalData.fullName?.charAt(0) || '?'}
            </div>
          )}
        </div>
        <div className="mt-4 flex gap-4 text-sm opacity-80">
          <span>✉ {personalData.email || '-'}</span>
          <span>📱 {personalData.phone || '-'}</span>
          <span>📍 {personalData.address || '-'}</span>
        </div>
      </div>

      {profileSummary && (
        <div className="mb-6 bg-emerald-50 p-4 rounded-lg">
          <h2 className="text-xl font-semibold text-emerald-700 mb-2">Ringkasan Profil</h2>
          <p className="text-gray-700">{profileSummary}</p>
        </div>
      )}

      {experience && experience.length > 0 && experience.some(e => e.company) && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-emerald-600 mb-3 flex items-center gap-2">
            💼 Pengalaman Kerja
          </h2>
          {experience.filter(e => e.company).map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-center bg-gray-50 p-3 rounded">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                  <p className="text-emerald-600">{exp.company}</p>
                </div>
                <span className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</span>
              </div>
              {exp.description && <p className="text-gray-600 mt-2 text-sm">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {education && education.length > 0 && education.some(e => e.institution) && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-emerald-600 mb-3 flex items-center gap-2">
            🎓 Pendidikan
          </h2>
          {education.filter(e => e.institution).map((edu, index) => (
            <div key={index} className="mb-2 flex justify-between bg-gray-50 p-3 rounded">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{edu.institution}</h3>
                <p className="text-emerald-600">{edu.major}</p>
              </div>
              <span className="text-gray-500">{edu.year}</span>
            </div>
          ))}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-emerald-600 mb-3 flex items-center gap-2">
            ⚡ Keahlian
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span key={index} className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}