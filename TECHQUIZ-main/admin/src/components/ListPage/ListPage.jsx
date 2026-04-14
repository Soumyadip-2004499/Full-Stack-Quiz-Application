  const { request } = useApi();

  const [confirmDelete, setConfirmDelete] = useState({
    open: false,
    techId: null,
    techName: "",
  });
  const [technologies, setTechnologies] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [animateBorder, setAnimateBorder] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "success",
  });
  const toastTimerRef = useRef(null);


        const formatted = data.map((q) => ({
          id: q._id,
          name: q.technology,
          level: q.level,
          timeLimit: q.timeLimit,
          questions: q.totalQuestions,
          uploadDate: q.createdAt,
          color: "bg-linear-to-r from-cyan-500 to-blue-500",
          icon: <Cpu className="w-5 h-5 md:w-6 md:h-6" />,
          status: "active",
          stars: 4.5,
        }));

  useEffect(() => {
    setAnimateBorder(true);
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const getLevelColor = (level) => {
    switch (level) {
      case "Basic":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Intermediate":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Advanced":
        return "bg-rose-50 text-rose-700 border-rose-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  const getLevelIcon = (level) => {
    switch (level) {
      case "Basic":
        return <CheckCircle className={listPageStyles.levelIconBase} />;
      case "Intermediate":
        return <AlertCircle className={listPageStyles.levelIconBase} />;
      case "Advanced":
        return <XCircle className={listPageStyles.levelIconBase} />;
      default:
        return null;
    }
  };

  const formatUploadDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
  };

  const filteredTechnologies = technologies.filter((tech) => {
    const matchesSearch = tech.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesLevel =
      selectedLevel === "All" || tech.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  
              

         {/* Toast Notification */}
          <div aria-live="polite" className={listPageStyles.toastContainer}>
            <div
              className={`${listPageStyles.toastOuter} ${
                toast.visible
                  ? listPageStyles.toastVisible
                  : listPageStyles.toastHidden
              }`}
            >
              <div className={listPageStyles.toastInner}>
                <div className={listPageStyles.toastIconBox}>
                  <CheckCircle className={listPageStyles.toastIcon} />
                </div>
                <div className="flex-1">
                  <p className={listPageStyles.toastMessage}>{toast.message}</p>
                </div>
                <button
                  onClick={closeToast}
                  className={listPageStyles.toastClose}
                  aria-label="Close notification"
                >
                  <X className={listPageStyles.toastCloseIcon} />
                </button>
              </div>
            </div>
          </div>



    {/* Card Body */}
                  <div className={listPageStyles.cardBody}>
                    <div className={listPageStyles.cardBodyContent}>
                      {/* Time and Questions */}
                      <div className={listPageStyles.statsGrid}>
                        <div
                          className={`${listPageStyles.statCardBase} ${listPageStyles.statCardTime}`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`${listPageStyles.statIconBox} ${listPageStyles.statIconBoxBlue}`}
                            >
                              <Clock
                                className={`${listPageStyles.statIcon} ${listPageStyles.statIconBlue}`}
                              />
                            </div>
                            <div>
                              <p className={listPageStyles.statLabel}>Time</p>
                              <p className={listPageStyles.statValue}>
                                {tech.timeLimit} min
                              </p>
                            </div>
                          </div>
                        </div>

                        <div
                          className={`${listPageStyles.statCardBase} ${listPageStyles.statCardQuestions}`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`${listPageStyles.statIconBox} ${listPageStyles.statIconBoxEmerald}`}
                            >
                              <FileText
                                className={`${listPageStyles.statIcon} ${listPageStyles.statIconEmerald}`}
                              />
                            </div>
                            <div>
                              <p className={listPageStyles.statLabel}>
                                Questions
                              </p>
                              <p className={listPageStyles.statValue}>
                                {tech.questions}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Upload Date */}
                      <div
                        className={`${listPageStyles.statCardBase} ${listPageStyles.statCardDate}`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`${listPageStyles.statIconBox} ${listPageStyles.statIconBoxPurple}`}
                          >
                            <Calendar
                              className={`${listPageStyles.statIcon} ${listPageStyles.statIconPurple}`}
                            />
                          </div>
                          <div>
                            <p className={listPageStyles.statLabel}>Uploaded</p>
                            <p className={listPageStyles.statValue}>
                              {formatUploadDate(tech.uploadDate)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className={listPageStyles.cardFooter}>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            setConfirmDelete({
                              open: true,
                              techId: tech.id,
                              techName: tech.name,
                            })
                          }
                          className={listPageStyles.deleteButton}
                        >
                          <Trash2 className={listPageStyles.trashIcon} />
                          <span className={listPageStyles.deleteText}>
                            Delete
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>


     {/* Confirm Delete Modal */}
          {confirmDelete.open && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl">
                <h3 className="text-lg font-semibold mb-2">Delete Quiz?</h3>

                <p className="text-sm text-gray-600 mb-6">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold">
                    {confirmDelete.techName}
                  </span>
                  ? This action cannot be undone.
                </p>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() =>
                      setConfirmDelete({ open: false, techId: null })
                    }
                    className="px-4 py-2 rounded-lg border"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={() => {
                      deleteTechnology(confirmDelete.techId);
                      setConfirmDelete({ open: false, techId: null });
                    }}
                    className="px-4 py-2 rounded-lg bg-red-500 text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}
                
        
