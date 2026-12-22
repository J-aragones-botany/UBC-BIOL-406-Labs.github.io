callr::r(function() {
  options(width = 75)
  rmarkdown::clean_site(".", preview = FALSE)
  rmarkdown::render_site(".", encoding = "UTF-8")
})
