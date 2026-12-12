require "webrick"

# Keep local video seeks independent of previously cached partial responses.
class PreviewVideoHandler < WEBrick::HTTPServlet::DefaultFileHandler
  def do_GET(request, response)
    response["Cache-Control"] = "no-store"
    super
  end
end

WEBrick::HTTPServlet::FileHandler.add_handler("mp4", PreviewVideoHandler)
